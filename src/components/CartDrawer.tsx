import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { STORE_CONFIG } from '../lib/config'
import { formatPKR, getCartWhatsAppUrl, getProductImage } from '../lib/format'

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    shippingFee,
    total,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart()

  if (!isDrawerOpen) return null

  const remainingForFreeShipping = Math.max(0, STORE_CONFIG.freeShippingThreshold - subtotal)

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-[#181512]/55 backdrop-blur-[2px]"
        onClick={closeDrawer}
      />
      <aside className="relative z-10 w-full max-w-md bg-[#fffdf9] h-full shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#e6ddd0]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#9c7432]" />
            <h2 className="font-serif text-2xl font-medium text-[#181512]">
              Your Bag <span className="text-base text-[#8a8076]">({totalItems})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="p-2 rounded-full text-[#6e655d] hover:bg-[#f2ece1] hover:text-[#181512] transition-colors"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {items.length > 0 && (
          <div className="px-5 sm:px-6 py-3 bg-[#f7f1e6] border-b border-[#e6ddd0]">
            <p className="text-xs text-[#5c534a] flex items-center gap-2">
              <Truck className="w-3.5 h-3.5 text-[#9c7432] shrink-0" />
              {remainingForFreeShipping === 0 ? (
                <span className="font-medium text-[#7d5b22]">
                  Complimentary nationwide shipping unlocked!
                </span>
              ) : (
                <span>
                  Add <strong className="text-[#181512]">{formatPKR(remainingForFreeShipping)}</strong>{' '}
                  more for free nationwide delivery.
                </span>
              )}
            </p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#e6ddd0] overflow-hidden">
              <div
                className="h-full bg-[#c9a86a] transition-all duration-500 rounded-full"
                style={{
                  width: `${Math.min(100, (subtotal / STORE_CONFIG.freeShippingThreshold) * 100)}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto subtle-scrollbar px-5 sm:px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#f2ece1] flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-[#9c7432]" />
              </div>
              <p className="font-serif text-2xl text-[#181512]">Your bag is empty</p>
              <p className="text-sm text-[#6e655d] mt-2 max-w-[240px]">
                Explore our curated bridal sets, jhumkas, and timeless kundan pieces.
              </p>
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#181512] text-[#faf7f2] text-xs font-medium uppercase tracking-[0.18em] hover:bg-[#9c7432] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-3.5 pb-4 border-b border-[#efe7db] last:border-b-0"
                >
                  <Link
                    to={`/product/${product.id}`}
                    onClick={closeDrawer}
                    className="w-20 h-24 rounded-xl overflow-hidden bg-[#f2ece1] shrink-0"
                  >
                    <img
                      src={getProductImage(product.images, 0)}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${product.id}`}
                        onClick={closeDrawer}
                        className="font-serif text-lg leading-tight text-[#181512] hover:text-[#9c7432] line-clamp-2"
                      >
                        {product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="p-1 text-[#9b9086] hover:text-rose-600 transition-colors"
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#9c7432] uppercase tracking-[0.14em] mt-0.5">
                      {product.category}
                    </p>
                    <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-lg border border-[#e6ddd0] bg-[#faf7f2]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="p-1.5 text-[#5c534a] hover:text-[#181512]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="p-1.5 text-[#5c534a] hover:text-[#181512]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#181512]">
                        {formatPKR(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#e6ddd0] bg-[#faf7f2] px-5 sm:px-6 py-5 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6e655d]">
                <span>Subtotal</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#6e655d]">
                <span>Delivery</span>
                <span>{shippingFee === 0 ? 'Free' : formatPKR(shippingFee)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#181512] pt-2 border-t border-[#e6ddd0]">
                <span>Estimated Total</span>
                <span>{formatPKR(total)}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 pt-1">
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="w-full py-3 rounded-xl bg-[#181512] hover:bg-[#9c7432] text-[#faf7f2] text-xs font-medium uppercase tracking-[0.18em] text-center transition-colors"
              >
                Proceed to Checkout
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/cart"
                  onClick={closeDrawer}
                  className="py-2.5 rounded-xl border border-[#d6c9b8] text-[#181512] hover:border-[#9c7432] hover:text-[#9c7432] text-xs font-medium text-center transition-colors"
                >
                  View Full Bag
                </Link>
                <a
                  href={getCartWhatsAppUrl(items, total)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 rounded-xl border border-[#1fa855]/40 bg-[#1fa855]/8 text-[#14783c] hover:bg-[#1fa855] hover:text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
