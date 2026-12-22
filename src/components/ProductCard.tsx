import { MessageCircle, ShoppingBag, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import {
  formatPKR,
  getEffectiveDiscount,
  getProductImage,
  getProductWhatsAppUrl,
  isBridalCategory,
} from '../lib/format'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const { showToast } = useToast()

  const discount = getEffectiveDiscount(product)
  const primaryImage = getProductImage(product.images, 0)
  const secondaryImage = product.images?.[1] || null
  const isOutOfStock = product.stock <= 0
  const bridal = isBridalCategory(product.category)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (isOutOfStock) return
    addItem(product, 1, true)
    showToast(`Added "${product.name}" to your bag`, 'success')
  }

  return (
    <article className="group flex flex-col bg-[#fffdf9] rounded-2xl border border-[#e6ddd0]/90 overflow-hidden shadow-[0_8px_28px_-18px_rgba(24,21,18,0.18)] hover:shadow-[0_18px_42px_-20px_rgba(24,21,18,0.24)] hover:border-[#c9a86a]/65 transition-all duration-300">
      {/* Image Frame */}
      <Link
        to={`/product/${product.id}`}
        className="relative block aspect-[4/5] w-full overflow-hidden bg-[#f2ece1]"
      >
        <img
          src={primaryImage}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full object-cover transition-all duration-700 ${
            secondaryImage ? 'group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-105'
          }`}
        />
        {secondaryImage && (
          <img
            src={secondaryImage}
            alt={`${product.name} alternate view`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-0 scale-100 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
          />
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5 z-10">
          {discount > 0 && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider bg-[#181512] text-[#dfc89d] shadow-sm">
              -{discount}% OFF
            </span>
          )}
          {product.is_new && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.14em] bg-[#fffdf9]/95 text-[#7d5b22] border border-[#c9a86a]/50 backdrop-blur-sm">
              New
            </span>
          )}
          {bridal && !product.is_new && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.14em] bg-[#f3e4df]/95 text-[#5b3d35] border border-[#d7b2a6]/60 backdrop-blur-sm">
              Bridal
            </span>
          )}
        </div>

        {/* Out of stock overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-[#181512]/45 backdrop-blur-[1px] flex items-center justify-center z-10">
            <span className="px-4 py-1.5 rounded-full bg-[#fffdf9] text-[#181512] text-xs font-semibold tracking-[0.15em] uppercase">
              Sold Out
            </span>
          </div>
        )}

        {/* Quick Add hover button (desktop) */}
        {!isOutOfStock && (
          <div className="hidden sm:block absolute inset-x-3 bottom-3 z-10 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#181512]/92 hover:bg-[#9c7432] text-[#faf7f2] text-xs font-medium tracking-[0.14em] uppercase backdrop-blur-sm transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add to Bag
            </button>
          </div>
        )}
      </Link>

      {/* Details */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#9c7432] font-medium truncate">
            {product.category}
          </span>
          {product.is_cod_available && (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#5c534a] bg-[#f2ece1] px-2 py-0.5 rounded-full shrink-0">
              <Truck className="w-3 h-3 text-[#9c7432]" />
              COD
            </span>
          )}
        </div>

        <Link
          to={`/product/${product.id}`}
          className="font-serif text-lg sm:text-[1.22rem] leading-snug font-medium text-[#181512] hover:text-[#9c7432] transition-colors line-clamp-2 min-h-[2.6em]"
        >
          {product.name}
        </Link>

        {/* Price Row */}
        <div className="mt-2.5 flex items-baseline flex-wrap gap-x-2.5 gap-y-0.5">
          <span className="text-base sm:text-[1.06rem] font-semibold text-[#181512]">
            {formatPKR(product.price)}
          </span>
          {product.original_price && product.original_price > product.price && (
            <span className="text-xs sm:text-sm text-[#9b9086] line-through">
              {formatPKR(product.original_price)}
            </span>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="mt-4 pt-3.5 border-t border-[#efe7db] flex items-center gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className="sm:hidden flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#181512] text-[#faf7f2] text-[11px] font-medium tracking-wider uppercase disabled:opacity-45"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add
          </button>
          <a
            href={getProductWhatsAppUrl(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-[#1fa855]/35 bg-[#1fa855]/[0.06] text-[#14783c] hover:bg-[#1fa855] hover:text-white hover:border-[#1fa855] text-[11px] font-medium tracking-wide transition-colors"
            title="Order via WhatsApp"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Order via WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  )
}
