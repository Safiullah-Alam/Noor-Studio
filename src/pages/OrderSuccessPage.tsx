import { CheckCircle2, MessageCircle, ShoppingBag, Sparkles, Truck } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { PAYMENT_DETAILS, STORE_CONFIG } from '../lib/config'
import { formatPKR, getOrderWhatsAppUrl, shortOrderRef } from '../lib/format'
import type { Order } from '../types'

const ORDER_BACKUP_KEY = 'noor-studio-last-order'

function loadOrder(stateOrder?: Order): Order | null {
  if (stateOrder) return stateOrder
  try {
    const raw = window.sessionStorage.getItem(ORDER_BACKUP_KEY)
    if (!raw) return null
    return JSON.parse(raw) as Order
  } catch {
    return null
  }
}

export function OrderSuccessPage() {
  const location = useLocation()
  const state = location.state as { order?: Order } | null
  const order = loadOrder(state?.order)

  if (!order) {
    return (
      <div className="bg-[#faf7f2] min-h-[70vh] flex items-center justify-center px-4 py-20">
        <div className="max-w-md text-center bg-[#fffdf9] rounded-3xl border border-[#e6ddd0] p-10 shadow-[var(--shadow-card)]">
          <Sparkles className="w-10 h-10 text-[#c9a86a] mx-auto mb-4" />
          <h1 className="font-serif text-3xl text-[#181512]">Thank You!</h1>
          <p className="text-sm text-[#6e655d] mt-2">
            No recent order details found in this session. Browse our latest collection or message
            us on WhatsApp for order tracking.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex px-7 py-3 rounded-full bg-[#181512] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.2em]"
          >
            Browse Shop
          </Link>
        </div>
      </div>
    )
  }

  const ref = shortOrderRef(order.id)
  const needsReceipt = order.payment_method !== 'COD'

  return (
    <div className="bg-[#faf7f2] min-h-screen py-12 sm:py-16 px-4">
      <div className="max-w-2xl mx-auto bg-[#fffdf9] rounded-3xl border border-[#e6ddd0] shadow-[var(--shadow-luxury)] overflow-hidden">
        {/* Top Accent Header */}
        <div className="bg-[#181512] text-[#faf7f2] px-6 sm:px-10 py-10 text-center border-b border-[#c9a86a]/30">
          <div className="w-16 h-16 rounded-full bg-[#c9a86a]/20 border border-[#c9a86a] flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-[#dfc89d]" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#c9a86a] font-medium">
            Order Confirmed
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium mt-2">
            Shukriya, {order.customer_name.split(' ')[0]}!
          </h1>
          <p className="text-sm text-[#cfc4b4] mt-3 max-w-md mx-auto">
            Your order <strong className="text-[#dfc89d]">{ref}</strong> has been received at our
            Karachi studio.
          </p>
        </div>

        <div className="p-6 sm:p-10 space-y-7">
          {/* Payment Receipt Reminder */}
          {needsReceipt && (
            <div className="p-4 sm:p-5 rounded-2xl bg-[#f3e4df]/70 border border-[#d7b2a6] text-sm text-[#4f342c] space-y-1.5">
              <p className="font-semibold">
                Action Required: Share your {order.payment_method} receipt
              </p>
              <p className="text-xs leading-relaxed">
                {order.payment_method === 'Bank Transfer'
                  ? `${PAYMENT_DETAILS.bankTransfer.bankName} • ${PAYMENT_DETAILS.bankTransfer.accountTitle} • Acct: ${PAYMENT_DETAILS.bankTransfer.accountNumber}`
                  : order.payment_method === 'JazzCash'
                    ? `JazzCash • ${PAYMENT_DETAILS.jazzCash.accountTitle} • ${PAYMENT_DETAILS.jazzCash.number}`
                    : `EasyPaisa • ${PAYMENT_DETAILS.easyPaisa.accountTitle} • ${PAYMENT_DETAILS.easyPaisa.number}`}
              </p>
              <p className="text-xs">
                Click the green WhatsApp button below to send your payment screenshot along with
                reference <strong>{ref}</strong>.
              </p>
            </div>
          )}

          {/* Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#faf7f2] rounded-2xl p-5 border border-[#efe7db]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9c7432] font-medium">
                Reference &amp; Payment
              </p>
              <p className="font-semibold text-[#181512] mt-1">{ref}</p>
              <p className="text-[#5c534a]">{order.payment_method}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9c7432] font-medium">
                Delivering To
              </p>
              <p className="font-semibold text-[#181512] mt-1">{order.city}</p>
              <p className="text-[#5c534a] text-xs mt-0.5">{order.address}</p>
              <p className="text-[#5c534a] text-xs mt-0.5">{order.phone}</p>
            </div>
          </div>

          {/* Items */}
          <div>
            <h2 className="font-serif text-2xl text-[#181512] mb-3">Ordered Pieces</h2>
            <ul className="divide-y divide-[#efe7db] border-y border-[#efe7db]">
              {order.items.map((item, i) => (
                <li key={`${item.product_id}-${i}`} className="py-3 flex items-center justify-between gap-3 text-sm">
                  <div className="flex items-center gap-3 min-w-0">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-14 rounded-lg object-cover bg-[#f2ece1] shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="font-medium text-[#181512] truncate">{item.name}</p>
                      <p className="text-xs text-[#8a8076]">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-semibold text-[#181512] shrink-0">
                    {formatPKR(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between items-center pt-4 text-lg font-semibold text-[#181512]">
              <span>Total</span>
              <span>{formatPKR(order.total)}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-[#6e655d]">
            <Truck className="w-4 h-4 text-[#9c7432] shrink-0 mt-0.5" />
            <span>
              Estimated delivery: Karachi ({STORE_CONFIG.deliveryEstimateKarachi}) • Nationwide (
              {STORE_CONFIG.deliveryEstimateNationwide}).
            </span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={getOrderWhatsAppUrl(order)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#1fa855] hover:bg-[#199148] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              <MessageCircle className="w-4.5 h-4.5" />
              Confirm on WhatsApp
            </a>
            <Link
              to="/shop"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#181512] hover:bg-[#9c7432] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
