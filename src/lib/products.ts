import type { Product, ProductInput } from '../types'
import { SAMPLE_PRODUCTS } from './sampleProducts'
import { isSupabaseConfigured, supabase } from './supabase'

function normalizeProduct(raw: Record<string, unknown>): Product {
  return {
    id: String(raw.id),
    name: String(raw.name ?? ''),
    description: String(raw.description ?? ''),
    price: Number(raw.price ?? 0),
    original_price:
      raw.original_price === null || raw.original_price === undefined || raw.original_price === ''
        ? null
        : Number(raw.original_price),
    discount: Number(raw.discount ?? 0),
    category: String(raw.category ?? 'Necklaces'),
    images: Array.isArray(raw.images) ? raw.images.map(String).filter(Boolean) : [],
    is_cod_available: Boolean(raw.is_cod_available ?? true),
    stock: Number(raw.stock ?? 0),
    is_featured: Boolean(raw.is_featured ?? false),
    is_new: Boolean(raw.is_new ?? false),
    created_at: String(raw.created_at ?? new Date().toISOString()),
  }
}

export interface ProductsFetchResult {
  products: Product[]
  usingFallback: boolean
  error: string | null
}

/**
 * Fetch products for the public storefront.
 * Always prioritizes real Supabase products. Falls back to sample items only
 * when Supabase is unconfigured, unreachable, or has zero products yet.
 */
export async function fetchStorefrontProducts(): Promise<ProductsFetchResult> {
  if (!isSupabaseConfigured) {
    return { products: SAMPLE_PRODUCTS, usingFallback: true, error: null }
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.warn('Supabase products query error:', error.message)
      return { products: SAMPLE_PRODUCTS, usingFallback: true, error: error.message }
    }

    const normalized = (data ?? []).map((row) => normalizeProduct(row as Record<string, unknown>))
    if (normalized.length > 0) {
      return { products: normalized, usingFallback: false, error: null }
    }

    return { products: SAMPLE_PRODUCTS, usingFallback: true, error: null }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to fetch products.'
    console.warn('Supabase fetch failed:', message)
    return { products: SAMPLE_PRODUCTS, usingFallback: true, error: message }
  }
}

/**
 * Fetch a single product by ID for ProductDetailPage.
 * Prioritizes Supabase for real product IDs; resolves sample fallback only for `sample-*` IDs.
 */
export async function fetchProductById(
  id: string
): Promise<{ product: Product | null; usingFallback: boolean }> {
  if (id.startsWith('sample-')) {
    const sampleMatch = SAMPLE_PRODUCTS.find((p) => p.id === id) || null
    return { product: sampleMatch, usingFallback: true }
  }

  if (!isSupabaseConfigured) {
    return { product: null, usingFallback: true }
  }

  const { data, error } = await supabase.from('products').select('*').eq('id', id).maybeSingle()
  if (error || !data) {
    return { product: null, usingFallback: false }
  }

  return { product: normalizeProduct(data as Record<string, unknown>), usingFallback: false }
}

/**
 * Strict Admin fetch — never uses fallback data so Admin always reflects the real database.
 */
export async function fetchAdminProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(error.message)
  }

  return (data ?? []).map((row) => normalizeProduct(row as Record<string, unknown>))
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .insert([
      {
        name: input.name.trim(),
        description: input.description.trim(),
        price: input.price,
        original_price: input.original_price,
        discount: input.discount,
        category: input.category,
        images: input.images,
        is_cod_available: input.is_cod_available,
        stock: input.stock,
        is_featured: input.is_featured,
        is_new: input.is_new,
      },
    ])
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  return normalizeProduct(data as Record<string, unknown>)
}

export async function updateProduct(id: string, input: ProductInput): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .update({
      name: input.name.trim(),
      description: input.description.trim(),
      price: input.price,
      original_price: input.original_price,
      discount: input.discount,
      category: input.category,
      images: input.images,
      is_cod_available: input.is_cod_available,
      stock: input.stock,
      is_featured: input.is_featured,
      is_new: input.is_new,
    })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  return normalizeProduct(data as Record<string, unknown>)
}

export async function deleteProduct(id: string): Promise<void> {
  const { error } = await supabase.from('products').delete().eq('id', id)
  if (error) {
    throw new Error(error.message)
  }
}
