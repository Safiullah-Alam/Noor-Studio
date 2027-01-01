import {
  Check,
  CreditCard,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { ProductImageSlider } from '../components/ProductImageSlider'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { STORE_CONFIG } from '../lib/config'
import {
  formatPKR,
  getEffectiveDiscount,
  getProductImage,
  getProductWhatsAppUrl,
  isBridalCategory,
} from '../lib/format'
import { fetchProductById, fetchStorefrontProducts } from '../lib/products'
import type { Product } from '../types'

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { addItem } = useCart()
  const { showToast } = useToast()

  const [product, setProduct] = useState<Product | null>(null)
  const [related, setRelated] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (!id) return
    let active = true
    setLoading(true)
    setQuantity(1)

    Promise.all([fetchProductById(id), fetchStorefrontProducts()]).then(([single, all]) => {
      if (!active) return
      setProduct(single.product)
      const pool = all.products.filter((p) => p.id !== id)
      const sameCategory = single.product
        ? pool.filter((p) => p.category === single.product?.category)
        : []
      const others = pool.filter((p) => !sameCategory.some((s) => s.id === p.id))
      setRelated([...sameCategory, ...others].slice(0, 4))
      setLoading(false)
    })

    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-6 space-y-3">
            <div className="aspect-[4/5] rounded-2xl bg-[#efe8dc]" />
            <div className="flex gap-2.5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="w-16 h-20 rounded-xl bg-[#efe8dc]" />
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 space-y-4 py-4">
            <div className="h-4 w-28 bg-[#efe8dc] rounded" />
            <div className="h-10 w-3/4 bg-[#efe8dc] rounded" />
            <div className="h-8 w-40 bg-[#efe8dc] rounded" />
            <div className="h-24 w-full bg-[#efe8dc] rounded" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#181512]">Piece Not Found</h1>
        <p className="text-sm text-[#6e655d] mt-3">
          This jewellery item may have been sold out or removed from our collection.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-flex px-7 py-3 rounded-full bg-[#181512] text-[#faf7f2] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#9c7432] transition-colors"
        >
          Return to Shop
        </Link>
      </div>
    )
  }

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [getProductImage(product.images, 0)]
  const discount = getEffectiveDiscount(product)
  const isOutOfStock = product.stock <= 0
  const maxQty = product.stock > 0 ? product.stock : 1
  const bridal = isBridalCategory(product.category)

  const handleAddToCart = () => {
    if (isOutOfStock) return
    addItem(product, quantity, true)
    showToast(`Added ${quantity} × "${product.name}" to your bag`, 'success')
  }

  const sliderBadges = (
    <>
      {discount > 0 && (
        <span className="inline-flex px-3 py-1 rounded-full bg-[#181512] text-[#dfc89d] text-xs font-semibold tracking-wider shadow-sm">
          -{discount}% OFF
        </span>
      )}
      {product.is_new && (
        <span className="inline-flex px-3 py-1 rounded-full bg-[#fffdf9]/95 text-[#7d5b22] border border-[#c9a86a]/60 text-[10px] font-semibold uppercase tracking-[0.16em]">
          New
        </span>
      )}
      {bridal && !product.is_new && (
        <span className="inline-flex px-3 py-1 rounded-full bg-[#f3e4df]/95 text-[#5b3d35] border border-[#d7b2a6]/60 text-[10px] font-semibold uppercase tracking-[0.16em]">
          Bridal
        </span>
      )}
    </>
  )

  return (
    <div className="bg-[#faf7f2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#6e655d] mb-6 sm:mb-8 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-[#9c7432]">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#9c7432]">
            Shop
          </Link>
          <span>/</span>
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#9c7432]"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#181512] truncate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sequential Image Slider */}
          <div className="lg:col-span-6">
            <ProductImageSlider
              images={images}
              productName={product.name}
              badges={sliderBadges}
            />
          </div>

          {/* Info */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
            <div>
              <div className="flex items-center flex-wrap gap-2.5 mb-2">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#9c7432] font-semibold">
                  {product.category}
                </span>
                <span className="text-[#d6c9b8]">•</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#6e655d]">
                  {bridal ? 'Bridal' : 'Non-Bridal'}
                </span>
                {product.is_cod_available && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#14783c] bg-[#1fa855]/10 border border-[#1fa855]/25 px-2.5 py-0.5 rounded-full">
                    <Truck className="w-3 h-3" />
                    COD Available
                  </span>
                )}
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#181512] leading-tight">
                {product.name}
              </h1>

              {/* Price */}
              <div className="mt-4 flex items-baseline flex-wrap gap-3">
                <span className="text-3xl font-semibold text-[#181512]">
                  {formatPKR(product.price)}
                </span>
                {product.original_price && product.original_price > product.price && (
                  <>
                    <span className="text-lg text-[#9b9086] line-through">
                      {formatPKR(product.original_price)}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#f3e4df] text-[#7c3d2d] text-xs font-semibold">
                      Save {formatPKR(product.original_price - product.price)}
                    </span>
                  </>
                )}
              </div>

              {/* Stock status */}
              <div className="mt-3 text-xs font-medium">
                {isOutOfStock ? (
                  <span className="text-rose-600">Currently Sold Out</span>
                ) : product.stock <= 5 ? (
                  <span className="text-amber-700 inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Only {product.stock} left in stock
                  </span>
                ) : (
                  <span className="text-emerald-700 inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" />
                    In Stock — Ready to dispatch
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="pt-4 border-t border-[#e6ddd0]">
              <p className="text-sm sm:text-base text-[#4a433d] leading-relaxed whitespace-pre-line">
                {product.description ||
                  'Handcrafted with antique gold plating, finely set stones, and luminous pearls by master artisans for The Noor Studio.'}
              </p>
            </div>

            {/* Quantity & CTAs */}
            <div className="space-y-3 pt-1">
              {!isOutOfStock && (
                <div className="flex items-center gap-4">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#5c534a] font-medium">
                    Quantity
                  </span>
                  <div className="inline-flex items-center rounded-xl border border-[#d6c9b8] bg-[#fffdf9]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="p-2.5 text-[#5c534a] hover:text-[#181512]"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                      className="p-2.5 text-[#5c534a] hover:text-[#181512]"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl bg-[#181512] hover:bg-[#9c7432] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors disabled:opacity-45 disabled:cursor-not-allowed shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {isOutOfStock ? 'Sold Out' : 'Add to Bag'}
                </button>

                <a
                  href={getProductWhatsAppUrl(product, quantity)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl bg-[#1fa855] hover:bg-[#199148] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4.5 h-4.5" />
                  Order via WhatsApp
                </a>
              </div>
            </div>

            {/* Service Highlights */}
            <div className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-5 space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <Truck className="w-4.5 h-4.5 text-[#9c7432] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#181512]">Nationwide Delivery &amp; COD</p>
                  <p className="text-xs text-[#6e655d] mt-0.5">
                    Karachi: {STORE_CONFIG.deliveryEstimateKarachi} • Nationwide:{' '}
                    {STORE_CONFIG.deliveryEstimateNationwide}. Free shipping above{' '}
                    {formatPKR(STORE_CONFIG.freeShippingThreshold)}.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-3 border-t border-[#efe7db]">
                <CreditCard className="w-4.5 h-4.5 text-[#9c7432] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#181512]">Payment Methods</p>
                  <p className="text-xs text-[#6e655d] mt-0.5">
                    {product.is_cod_available ? 'Cash on Delivery, ' : ''}Bank Transfer, JazzCash
                    &amp; EasyPaisa.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-3 border-t border-[#efe7db]">
                <ShieldCheck className="w-4.5 h-4.5 text-[#9c7432] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#181512]">Signature Box &amp; Care</p>
                  <p className="text-xs text-[#6e655d] mt-0.5">
                    Quality inspected before dispatch. Keep away from perfumes and moisture.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16 sm:mt-20 pt-12 border-t border-[#e6ddd0]">
            <div className="flex items-end justify-between mb-7">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#9c7432] font-medium">
                  Complete the Look
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#181512] mt-1">
                  You May Also Like
                </h2>
              </div>
              <Link
                to="/shop"
                className="text-xs uppercase tracking-[0.18em] text-[#7d5b22] hover:text-[#181512]"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
