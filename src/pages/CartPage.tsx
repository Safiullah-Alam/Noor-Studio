import { ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { STORE_CONFIG } from '../lib/config'
import { formatPKR, getCartWhatsAppUrl, getProductImage } from '../lib/format'

export function CartPage() {
  const { items, subtotal, shippingFee, total, updateQuantity, removeItem, clearCart } = useCart()

  const remainingForFreeShipping = Math.max(0, STORE_CONFIG.freeShippingThreshold - subtotal)

  if (items.length === 0) {
    return (
      <div className="bg-[#faf7f2] min-h-[70vh] flex items-center justify-center px-4 py-20">
        <div className="max-w-md text-center bg-[#fffdf9] border border-[#e6ddd0] rounded-3xl p-10 shadow-[var(--shadow-card)]">
          <div className="w-16 h-16 rounded-full bg-[#f2ece1] flex items-center justify-center mx-auto mb-5">
            <ShoppingBag className="w-7 h-7 text-[#9c7432]" />
          </div>
          <h1 className="font-serif text-3xl text-[#181512]">Your Shopping Bag is Empty</h1>
          <p className="text-sm text-[#6e655d] mt-3 leading-relaxed">
            Discover our handcrafted Pakistani bridal sets, kundan necklaces, and antique gold
            jhumkas.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#181512] hover:bg-[#9c7432] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
          >
            Continue Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#faf7f2] min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#9c7432] font-medium">
              The Noor Studio
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#181512] mt-1">
              Shopping Bag
            </h1>
          </div>
          <button
            type="button"
            onClick={clearCart}
            className="text-xs text-[#8a8076] hover:text-rose-600 underline self-start sm:self-auto"
          >
            Clear bag
          </button>
        </div>

        {/* Free Shipping Banner */}
        <div className="mb-8 px-5 py-4 rounded-2xl bg-[#fffdf9] border border-[#e6ddd0]">
          <div className="flex items-center gap-2.5 text-sm text-[#4a433d]">
            <Truck className="w-4.5 h-4.5 text-[#9c7432] shrink-0" />
            {remainingForFreeShipping === 0 ? (
              <span className="font-medium text-[#7d5b22]">
                Your order qualifies for complimentary nationwide delivery!
              </span>
            ) : (
              <span>
                Add <strong className="text-[#181512]">{formatPKR(remainingForFreeShipping)}</strong>{' '}
                more to unlock free shipping across Pakistan.
              </span>
            )}
          </div>
          <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#efe7db] overflow-hidden">
            <div
              className="h-full bg-[#c9a86a] transition-all duration-500"
              style={{
                width: `${Math.min(100, (subtotal / STORE_CONFIG.freeShippingThreshold) * 100)}%`,
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Items */}
          <div className="lg:col-span-8 space-y-4">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-4 sm:gap-5 p-4 sm:p-5 bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] shadow-[var(--shadow-card)]"
              >
                <Link
                  to={`/product/${product.id}`}
                  className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl overflow-hidden bg-[#f2ece1] shrink-0"
                >
                  <img
                    src={getProductImage(product.images, 0)}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#9c7432] font-medium">
                        {product.category}
                      </p>
                      <Link
                        to={`/product/${product.id}`}
                        className="font-serif text-xl sm:text-2xl text-[#181512] hover:text-[#9c7432] transition-colors"
                      >
                        {product.name}
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      className="p-2 rounded-lg text-[#9b9086] hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-1 flex items-center gap-2 text-xs text-[#6e655d]">
                    <span>{formatPKR(product.price)} each</span>
                    {product.is_cod_available && (
                      <span className="px-2 py-0.5 rounded-full bg-[#f2ece1] text-[#5c534a] text-[10px]">
                        COD Available
                      </span>
                    )}
                  </div>

                  <div className="mt-auto pt-4 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center rounded-xl border border-[#d6c9b8] bg-[#faf7f2]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="p-2 text-[#5c534a] hover:text-[#181512]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="p-2 text-[#5c534a] hover:text-[#181512]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-base sm:text-lg font-semibold text-[#181512]">
                      {formatPKR(product.price * quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-6 shadow-[var(--shadow-card)] space-y-5">
            <h2 className="font-serif text-2xl font-medium text-[#181512] pb-3 border-b border-[#efe7db]">
              Order Summary
            </h2>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-[#5c534a]">
                <span>Subtotal</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5c534a]">
                <span>Nationwide Shipping</span>
                <span>{shippingFee === 0 ? 'Free' : formatPKR(shippingFee)}</span>
              </div>
              <div className="pt-3 border-t border-[#efe7db] flex justify-between text-lg font-semibold text-[#181512]">
                <span>Total</span>
                <span>{formatPKR(total)}</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <Link
                to="/checkout"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#181512] hover:bg-[#9c7432] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={getCartWhatsAppUrl(items, total)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl border border-[#1fa855]/40 bg-[#1fa855]/8 text-[#14783c] hover:bg-[#1fa855] hover:text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Order Entire Bag via WhatsApp
              </a>
            </div>
            <Link
              to="/shop"
              className="block text-center text-xs text-[#6e655d] hover:text-[#9c7432] underline"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </div>
  )
}
