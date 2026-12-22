import {
  AlertCircle,
  ImagePlus,
  Loader2,
  Star,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react'
import { useRef, useState } from 'react'
import { useToast } from '../../context/ToastContext'
import { PRODUCT_CATEGORIES, STORAGE_BUCKET } from '../../lib/config'
import { calculateDiscount } from '../../lib/format'
import { createProduct, updateProduct } from '../../lib/products'
import { uploadProductImages } from '../../lib/storage'
import type { Product, ProductInput } from '../../types'

interface ProductFormModalProps {
  product: Product | null
  onClose: () => void
  onSaved: (saved: Product, isNew: boolean) => void
}

export function ProductFormModal({ product, onClose, onSaved }: ProductFormModalProps) {
  const { showToast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const isEditing = Boolean(product)

  const initialCategoryInList =
    product && (PRODUCT_CATEGORIES as readonly string[]).includes(product.category)

  const [name, setName] = useState(product?.name ?? '')
  const [description, setDescription] = useState(product?.description ?? '')
  const [categorySelect, setCategorySelect] = useState(
    product ? (initialCategoryInList ? product.category : '__custom__') : PRODUCT_CATEGORIES[0]
  )
  const [customCategory, setCustomCategory] = useState(
    product && !initialCategoryInList ? product.category : ''
  )
  const [price, setPrice] = useState(product ? String(product.price) : '')
  const [originalPrice, setOriginalPrice] = useState(
    product?.original_price ? String(product.original_price) : ''
  )
  const [discount, setDiscount] = useState(product ? String(product.discount ?? 0) : '0')
  const [stock, setStock] = useState(product ? String(product.stock) : '1')
  const [isCodAvailable, setIsCodAvailable] = useState(product?.is_cod_available ?? true)
  const [isFeatured, setIsFeatured] = useState(product?.is_featured ?? false)
  const [isNew, setIsNew] = useState(product?.is_new ?? true)
  const [images, setImages] = useState<string[]>(product?.images ?? [])

  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState<{ done: number; total: number } | null>(null)
  const [dragging, setDragging] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePriceChange = (nextPrice: string) => {
    setPrice(nextPrice)
    const p = Number(nextPrice)
    const orig = Number(originalPrice)
    if (p > 0 && orig > p) {
      setDiscount(String(calculateDiscount(p, orig)))
    }
  }

  const handleOriginalPriceChange = (nextOriginal: string) => {
    setOriginalPrice(nextOriginal)
    const p = Number(price)
    const orig = Number(nextOriginal)
    if (p > 0 && orig > p) {
      setDiscount(String(calculateDiscount(p, orig)))
    } else if (!nextOriginal) {
      setDiscount('0')
    }
  }

  const handleFilesSelected = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList).filter((f) => f.type.startsWith('image/'))
    if (files.length === 0) {
      setError('Please select valid image files (JPG, PNG, WebP, or AVIF).')
      return
    }

    setError(null)
    setUploading(true)
    setUploadProgress({ done: 0, total: files.length })

    try {
      const uploadedUrls = await uploadProductImages(files, (done, total) => {
        setUploadProgress({ done, total })
      })
      setImages((prev) => [...prev, ...uploadedUrls])
      showToast(
        `Uploaded ${uploadedUrls.length} ${uploadedUrls.length === 1 ? 'image' : 'images'} to Supabase Storage`,
        'success'
      )
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : `Failed to upload image to "${STORAGE_BUCKET}" bucket.`
      )
    } finally {
      setUploading(false)
      setUploadProgress(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const makeCoverImage = (index: number) => {
    if (index === 0) return
    setImages((prev) => {
      const next = [...prev]
      const [chosen] = next.splice(index, 1)
      next.unshift(chosen)
      return next
    })
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const finalCategory =
      categorySelect === '__custom__' ? customCategory.trim() : categorySelect
    const numericPrice = Number(price)
    const numericOriginal = originalPrice.trim() ? Number(originalPrice) : null
    const numericDiscount = Number(discount) || 0
    const numericStock = Number(stock)

    if (!name.trim()) {
      setError('Product name is required.')
      return
    }
    if (!finalCategory) {
      setError('Please choose or enter a category.')
      return
    }
    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      setError('Please enter a valid selling price.')
      return
    }
    if (numericOriginal !== null && (!Number.isFinite(numericOriginal) || numericOriginal < 0)) {
      setError('Original price must be a valid number.')
      return
    }
    if (!Number.isFinite(numericStock) || numericStock < 0) {
      setError('Stock quantity must be 0 or higher.')
      return
    }
    if (uploading) {
      setError('Please wait for image uploads to finish before saving.')
      return
    }

    const payload: ProductInput = {
      name: name.trim(),
      description: description.trim(),
      price: numericPrice,
      original_price: numericOriginal,
      discount: Math.min(100, Math.max(0, numericDiscount)),
      category: finalCategory,
      images,
      is_cod_available: isCodAvailable,
      stock: Math.floor(numericStock),
      is_featured: isFeatured,
      is_new: isNew,
    }

    setSaving(true)
    try {
      const saved = product
        ? await updateProduct(product.id, payload)
        : await createProduct(payload)
      showToast(
        isEditing ? `Updated "${saved.name}"` : `Added "${saved.name}" to catalog`,
        'success'
      )
      onSaved(saved, !isEditing)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save product.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <div
        className="absolute inset-0 bg-[#181512]/65 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[92vh] bg-[#fffdf9] rounded-3xl border border-[#e6ddd0] shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[#e6ddd0] bg-[#faf7f2]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#9c7432] font-medium">
              Catalog Management
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#181512]">
              {isEditing ? 'Edit Product' : 'Add New Product'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#6e655d] hover:bg-[#efe8dc] hover:text-[#181512]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto subtle-scrollbar p-5 sm:p-7 space-y-6">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-start gap-2.5">
              <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* IMAGE UPLOADER */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase tracking-[0.18em] text-[#181512] font-semibold">
                Product Images ({images.length})
              </label>
              <span className="text-[11px] text-[#7c6f60]">
                Direct upload to Supabase <code className="bg-[#f2ece1] px-1 rounded">{STORAGE_BUCKET}</code>
              </span>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault()
                setDragging(true)
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault()
                setDragging(false)
                if (e.dataTransfer.files?.length) {
                  handleFilesSelected(e.dataTransfer.files)
                }
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`relative rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center transition-all cursor-pointer ${
                dragging
                  ? 'border-[#9c7432] bg-[#f7f0e3]'
                  : 'border-[#d8ccbc] bg-[#faf7f2] hover:border-[#c9a86a]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => e.target.files && handleFilesSelected(e.target.files)}
              />
              {uploading ? (
                <div className="flex flex-col items-center gap-2 text-[#7d5b22]">
                  <Loader2 className="w-8 h-8 animate-spin" />
                  <p className="text-sm font-medium">
                    Uploading {uploadProgress?.done ?? 0} of {uploadProgress?.total ?? 0} images...
                  </p>
                  <p className="text-xs text-[#6e655d]">Saving public URLs to product gallery</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-[#f3e4df] flex items-center justify-center">
                    <UploadCloud className="w-6 h-6 text-[#9c7432]" />
                  </div>
                  <p className="text-sm font-medium text-[#181512]">
                    Drop product photos here or click to browse
                  </p>
                  <p className="text-xs text-[#6e655d]">
                    Supports multiple JPG, PNG, WebP or AVIF images (max 5 MB each)
                  </p>
                </div>
              )}
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 pt-1">
                {images.map((url, idx) => (
                  <div
                    key={`${url}-${idx}`}
                    className={`group relative aspect-[4/5] rounded-xl overflow-hidden bg-[#f2ece1] border-2 ${
                      idx === 0 ? 'border-[#9c7432]' : 'border-[#e6ddd0]'
                    }`}
                  >
                    <img src={url} alt="" className="w-full h-full object-cover" />
                    {idx === 0 && (
                      <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-[#181512] text-[#dfc89d] text-[9px] font-semibold uppercase tracking-wider">
                        Cover
                      </span>
                    )}
                    <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/75 to-transparent flex items-center justify-between gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      {idx !== 0 ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            makeCoverImage(idx)
                          }}
                          className="p-1 rounded-md bg-white/90 text-[#7d5b22] hover:bg-white"
                          title="Set as cover image"
                        >
                          <Star className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <span />
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          removeImage(idx)
                        }}
                        className="p-1 rounded-md bg-rose-600 text-white hover:bg-rose-700"
                        title="Remove image"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="aspect-[4/5] rounded-xl border-2 border-dashed border-[#dfd5c7] hover:border-[#9c7432] bg-[#faf7f2] flex flex-col items-center justify-center gap-1 text-[#7c6f60] hover:text-[#9c7432] transition-colors"
                >
                  <ImagePlus className="w-5 h-5" />
                  <span className="text-[10px] font-medium">Add more</span>
                </button>
              </div>
            )}
          </div>

          {/* Basic Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Mehar Royal Kundan Bridal Set"
                className="w-full px-4 py-2.5 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                Category *
              </label>
              <select
                value={categorySelect}
                onChange={(e) => setCategorySelect(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
              >
                {PRODUCT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
                <option value="__custom__">Other / Custom Category...</option>
              </select>
              <p className="text-[10px] text-[#8a8076] mt-1">
                Categories containing &ldquo;Bridal&rdquo;, &ldquo;Nikah&rdquo;, &ldquo;Barat&rdquo;, or &ldquo;Walima&rdquo; appear in the Bridal Edit filter.
              </p>
            </div>

            {categorySelect === '__custom__' ? (
              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                  Custom Category *
                </label>
                <input
                  type="text"
                  required
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="e.g. Bridal Chokers"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                  Stock Quantity *
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
                />
              </div>
            )}

            {categorySelect === '__custom__' && (
              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                  Stock Quantity *
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
                />
              </div>
            )}
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                Sale Price (PKR) *
              </label>
              <input
                type="number"
                min={0}
                step="any"
                required
                value={price}
                onChange={(e) => handlePriceChange(e.target.value)}
                placeholder="12500"
                className="w-full px-4 py-2.5 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                Original Price (PKR)
              </label>
              <input
                type="number"
                min={0}
                step="any"
                value={originalPrice}
                onChange={(e) => handleOriginalPriceChange(e.target.value)}
                placeholder="15000"
                className="w-full px-4 py-2.5 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                Discount %
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                placeholder="17"
                className="w-full px-4 py-2.5 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
              Description
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe plating, stones, pearls, set contents (necklace, earrings, tikka), and styling notes..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
            />
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                label: 'COD Available',
                desc: 'Show COD badge',
                checked: isCodAvailable,
                onChange: setIsCodAvailable,
              },
              {
                label: 'Featured Piece',
                desc: 'Show on Homepage',
                checked: isFeatured,
                onChange: setIsFeatured,
              },
              {
                label: 'New Arrival',
                desc: 'Show New badge',
                checked: isNew,
                onChange: setIsNew,
              },
            ].map((toggle) => (
              <label
                key={toggle.label}
                className="flex items-start gap-3 p-3.5 rounded-xl border border-[#e6ddd0] bg-[#faf7f2] cursor-pointer hover:border-[#c9a86a]"
              >
                <input
                  type="checkbox"
                  checked={toggle.checked}
                  onChange={(e) => toggle.onChange(e.target.checked)}
                  className="mt-0.5 accent-[#9c7432] w-4 h-4 rounded"
                />
                <div>
                  <span className="block text-sm font-medium text-[#181512]">{toggle.label}</span>
                  <span className="block text-[11px] text-[#7c6f60]">{toggle.desc}</span>
                </div>
              </label>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-[#e6ddd0]">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-xl border border-[#d6c9b8] text-xs font-medium uppercase tracking-[0.16em] text-[#5c534a] hover:bg-[#f2ece1]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#181512] hover:bg-[#9c7432] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors disabled:opacity-55"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              {isEditing ? 'Save Changes' : 'Publish Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
