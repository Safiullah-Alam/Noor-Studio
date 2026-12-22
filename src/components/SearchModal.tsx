import { ArrowRight, Search, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PRODUCT_CATEGORIES } from '../lib/config'
import { formatPKR, getProductImage } from '../lib/format'
import { fetchStorefrontProducts } from '../lib/products'
import type { Product } from '../types'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    if (!isOpen) return
    let active = true
    fetchStorefrontProducts().then((res) => {
      if (active) setAllProducts(res.products)
    })
    return () => {
      active = false
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const trimmed = query.trim().toLowerCase()
  const matches = trimmed
    ? allProducts
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmed) ||
            p.category.toLowerCase().includes(trimmed) ||
            p.description.toLowerCase().includes(trimmed)
        )
        .slice(0, 6)
    : allProducts.slice(0, 4)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onClose()
    navigate(trimmed ? `/shop?search=${encodeURIComponent(query.trim())}` : '/shop')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div
        className="absolute inset-0 bg-[#181512]/60 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] shadow-2xl overflow-hidden animate-fade-in-up">
        <form onSubmit={handleSubmit} className="flex items-center gap-3 px-5 py-4 border-b border-[#e6ddd0]">
          <Search className="w-5 h-5 text-[#9c7432] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bridal sets, jhumkas, kundan, bangles..."
            className="flex-1 bg-transparent text-base text-[#181512] placeholder:text-[#9b9086] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#6e655d] hover:bg-[#f2ece1]"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="p-5 space-y-5 max-h-[65vh] overflow-y-auto subtle-scrollbar">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9c7432] font-medium mb-2.5">
              Popular Categories
            </p>
            <div className="flex flex-wrap gap-2">
              {PRODUCT_CATEGORIES.slice(0, 6).map((cat) => (
                <Link
                  key={cat}
                  to={`/shop?category=${encodeURIComponent(cat)}`}
                  onClick={onClose}
                  className="px-3.5 py-1.5 rounded-full text-xs bg-[#f2ece1] text-[#292521] hover:bg-[#181512] hover:text-[#dfc89d] transition-colors"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9c7432] font-medium">
                {trimmed ? `Results for "${query.trim()}"` : 'Curated Pieces'}
              </p>
              <button
                type="button"
                onClick={handleSubmit}
                className="text-xs text-[#6e655d] hover:text-[#9c7432] inline-flex items-center gap-1"
              >
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            {matches.length === 0 ? (
              <p className="text-sm text-[#6e655d] py-6 text-center">
                No matching jewellery pieces found. Try another keyword.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matches.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    onClick={onClose}
                    className="flex items-center gap-3 p-2.5 rounded-xl border border-[#efe7db] hover:border-[#c9a86a] hover:bg-[#faf7f2] transition-colors"
                  >
                    <img
                      src={getProductImage(product.images, 0)}
                      alt={product.name}
                      className="w-14 h-16 rounded-lg object-cover bg-[#f2ece1] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-serif text-base text-[#181512] truncate">{product.name}</p>
                      <p className="text-[11px] text-[#9c7432]">{product.category}</p>
                      <p className="text-xs font-semibold text-[#181512] mt-0.5">
                        {formatPKR(product.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
