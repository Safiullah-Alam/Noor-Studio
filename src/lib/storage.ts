import { STORAGE_BUCKET } from './config'
import { sanitizeFileName } from './format'
import { supabase } from './supabase'

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif']

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return `"${file.name}" is not a supported image format. Use JPG, PNG, WebP, or AVIF.`
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `"${file.name}" exceeds the 5 MB limit.`
  }
  return null
}

/**
 * Uploads a single image file directly to Supabase Storage (`product-images` bucket)
 * and returns its public URL.
 */
export async function uploadProductImage(file: File): Promise<string> {
  const validationError = validateImageFile(file)
  if (validationError) {
    throw new Error(validationError)
  }

  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const filePath = `products/${uniqueSuffix}-${sanitizeFileName(file.name)}`

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    })

  if (uploadError) {
    throw new Error(
      `Failed to upload "${file.name}": ${uploadError.message}. Verify the "${STORAGE_BUCKET}" bucket exists and allows uploads.`
    )
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath)
  if (!data?.publicUrl) {
    throw new Error(`Could not resolve public URL for "${file.name}".`)
  }

  return data.publicUrl
}

/**
 * Uploads multiple images sequentially/concurrently and returns public URLs.
 */
export async function uploadProductImages(
  files: File[],
  onProgress?: (completed: number, total: number) => void
): Promise<string[]> {
  const urls: string[] = []
  let completed = 0

  for (const file of files) {
    const url = await uploadProductImage(file)
    urls.push(url)
    completed += 1
    onProgress?.(completed, files.length)
  }

  return urls
}

/**
 * Best-effort removal of a stored image if its URL belongs to our product-images bucket.
 */
export async function deleteProductImageByUrl(url: string): Promise<void> {
  const marker = `/storage/v1/object/public/${STORAGE_BUCKET}/`
  const idx = url.indexOf(marker)
  if (idx === -1) return

  const filePath = decodeURIComponent(url.slice(idx + marker.length).split('?')[0])
  if (!filePath) return

  const { error } = await supabase.storage.from(STORAGE_BUCKET).remove([filePath])
  if (error) {
    console.warn('Could not delete image from storage:', error.message)
  }
}
