import {
  AlertCircle,
  Banknote,
  Building2,
  Check,
  Copy,
  Loader2,
  Lock,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { PAKISTAN_CITIES, PAYMENT_DETAILS, STORE_CONFIG } from '../lib/config'
import { formatPKR, getCartWhatsAppUrl, getProductImage } from '../lib/format'
import { createOrder } from '../lib/orders'
import type { PaymentMethod } from '../types'

const ORDER_BACKUP_KEY = 'noor-studio-last-order'

export function CheckoutPage() {
  const { items, subtotal, shippingFee, total, allCodAvailable, clearCart } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('Karachi')
  const [customCity, setCustomCity] = useState('')
  const [address, setAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    allCodAvailable ? 'COD' : 'Bank Transfer'
  )
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const handleCopy = async (label: string, value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      showToast(`${label} copied`, 'info')
      window.setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      showToast(`Copy manually: ${value}`, 'info')
    }
  }

  if (items.length === 0) {
    return (
      <div className="bg-[#faf7f2] min-h-[70vh] flex items-center justify-center px-4 py-20">
        <div className="max-w-md text-center bg-[#fffdf9] border border-[#e6ddd0] rounded-3xl p-10 shadow-[var(--shadow-card)]">
          <h1 className="font-serif text-3xl text-[#181512]">No Items to Checkout</h1>
          <p className="text-sm text-[#6e655d] mt-3">
            Add your favourite jewellery pieces to your bag before proceeding to checkout.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex px-7 py-3.5 rounded-full bg-[#181512] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#9c7432] transition-colors"
          >
            Explore Collection
          </Link>
        </div>
      </div>
    )
  }

  const finalCity = city === 'Other City' ? customCity.trim() : city

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!customerName.trim() || customerName.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }
    const cleanPhone = phone.replace(/[^\d+]/g, '')
    if (cleanPhone.length < 10) {
      setError('Please enter a valid Pakistani phone/WhatsApp number (e.g. 0300-1234567).')
      return
    }
    if (!finalCity) {
      setError('Please select or enter your city.')
      return
    }
    if (!address.trim() || address.trim().length < 8) {
      setError('Please provide your complete street address, house/apartment number, and area.')
      return
    }
    if (paymentMethod === 'COD' && !allCodAvailable) {
      setError('Cash on Delivery is unavailable for one or more items in your bag. Please choose Bank Transfer, JazzCash, or EasyPaisa.')
      return
    }

    setSubmitting(true)
    try {
      const order = await createOrder({
        customer_name: customerName.trim(),
        phone: phone.trim(),
        city: finalCity,
        address: address.trim(),
        payment_method: paymentMethod,
        total,
        items: items.map((item) => ({
          product_id: item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
          image: getProductImage(item.product.images, 0),
          category: item.product.category,
        })),
      })

      try {
        window.sessionStorage.setItem(ORDER_BACKUP_KEY, JSON.stringify(order))
      } catch {
        // ignore storage errors
      }
      clearCart()
      showToast('Order placed successfully! Thank you for choosing The Noor Studio.', 'success')
      navigate('/order-success', { state: { order } })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to place your order right now.'
      setError(
        `${msg} — Make sure the Supabase "orders" table exists (see supabase/schema.sql), or complete your order directly via WhatsApp below.`
      )
    } finally {
      setSubmitting(false)
    }
  }

  const paymentOptions: {
    id: PaymentMethod
    title: string
    desc: string
    icon: typeof Banknote
    disabled?: boolean
  }[] = [
    {
      id: 'COD',
      title: 'Cash on Delivery (COD)',
      desc: allCodAvailable
        ? 'Pay in cash when your parcel arrives anywhere in Pakistan.'
        : 'Unavailable because an item in your bag requires advance payment.',
      icon: Banknote,
      disabled: !allCodAvailable,
    },
    {
      id: 'Bank Transfer',
      title: 'Bank Transfer',
      desc: 'Direct online transfer via Meezan Bank / Raast / 1Link.',
      icon: Building2,
    },
    {
      id: 'JazzCash',
      title: 'JazzCash',
      desc: 'Fast mobile wallet transfer with receipt verification on WhatsApp.',
      icon: Smartphone,
    },
    {
      id: 'EasyPaisa',
      title: 'EasyPaisa',
      desc: 'Instant EasyPaisa transfer with receipt verification on WhatsApp.',
      icon: Smartphone,
    },
  ]

  return (
    <div className="bg-[#faf7f2] min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9c7432] font-medium">
            Secure Checkout
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#181512] mt-1">
            Complete Your Order
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Customer Details */}
            <section className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-6 sm:p-7 shadow-[var(--shadow-card)] space-y-5">
              <h2 className="font-serif text-2xl font-medium text-[#181512] pb-3 border-b border-[#efe7db]">
                1. Delivery Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ayesha Khan"
                    className="w-full px-4 py-3 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm text-[#181512] focus:outline-none focus:border-[#9c7432]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full px-4 py-3 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm text-[#181512] focus:outline-none focus:border-[#9c7432]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                    City *
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm text-[#181512] focus:outline-none focus:border-[#9c7432]"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {city === 'Other City' && (
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                      Enter City Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customCity}
                      onChange={(e) => setCustomCity(e.target.value)}
                      placeholder="e.g. Rahim Yar Khan"
                      className="w-full px-4 py-3 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm text-[#181512] focus:outline-none focus:border-[#9c7432]"
                    />
                  </div>
                )}

                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                    Complete Delivery Address *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House/Flat #, Street, Sector/Block, Nearest Landmark"
                    className="w-full px-4 py-3 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm text-[#181512] focus:outline-none focus:border-[#9c7432]"
                  />
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-6 sm:p-7 shadow-[var(--shadow-card)] space-y-5">
              <h2 className="font-serif text-2xl font-medium text-[#181512] pb-3 border-b border-[#efe7db]">
                2. Payment Method
              </h2>

              <div className="space-y-3">
                {paymentOptions.map(({ id, title, desc, icon: Icon, disabled }) => {
                  const active = paymentMethod === id
                  return (
                    <label
                      key={id}
                      className={`flex items-start gap-3.5 p-4 rounded-xl border transition-all ${
                        disabled
                          ? 'opacity-50 cursor-not-allowed border-[#e6ddd0] bg-[#f7f3ec]'
                          : active
                            ? 'cursor-pointer border-[#9c7432] bg-[#f7f0e3] ring-1 ring-[#c9a86a]/40'
                            : 'cursor-pointer border-[#e6ddd0] bg-[#faf7f2] hover:border-[#c9a86a]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        disabled={disabled}
                        checked={active}
                        onChange={() => setPaymentMethod(id)}
                        className="mt-1 accent-[#9c7432] w-4 h-4"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#9c7432]" />
                          <span className="font-semibold text-sm text-[#181512]">{title}</span>
                        </div>
                        <p className="text-xs text-[#6e655d] mt-1">{desc}</p>
                      </div>
                    </label>
                  )
                })}
              </div>

              {/* Dynamic Payment Instructions */}
              {paymentMethod === 'Bank Transfer' && (
                <div className="p-4 sm:p-5 rounded-xl bg-[#181512] text-[#faf7f2] space-y-2.5 text-xs sm:text-sm">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#dfc89d] font-semibold">
                    Bank Transfer Instructions
                  </p>
                  <p className="text-[#d6ccbe]">
                    Please transfer <strong>{formatPKR(total)}</strong> to the account below and
                    send the screenshot on WhatsApp after placing your order:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {[
                      { key: 'bank', label: 'Bank', value: PAYMENT_DETAILS.bankTransfer.bankName },
                      {
                        key: 'title',
                        label: 'Account Title',
                        value: PAYMENT_DETAILS.bankTransfer.accountTitle,
                      },
                      {
                        key: 'acct',
                        label: 'Account Number',
                        value: PAYMENT_DETAILS.bankTransfer.accountNumber,
                      },
                      { key: 'iban', label: 'IBAN', value: PAYMENT_DETAILS.bankTransfer.iban },
                    ].map((row) => (
                      <div
                        key={row.key}
                        className="flex items-center justify-between gap-2 bg-white/8 border border-white/12 rounded-lg px-3 py-2"
                      >
                        <div className="min-w-0">
                          <span className="block text-[10px] uppercase tracking-wider text-[#c9a86a]">
                            {row.label}
                          </span>
                          <span className="block font-medium truncate">{row.value}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(row.label, row.value, row.key)}
                          className="p-1.5 rounded hover:bg-white/10 text-[#dfc89d] shrink-0"
                          aria-label={`Copy ${row.label}`}
                        >
                          {copiedKey === row.key ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(paymentMethod === 'JazzCash' || paymentMethod === 'EasyPaisa') && (
                <div className="p-4 sm:p-5 rounded-xl bg-[#181512] text-[#faf7f2] space-y-2.5 text-xs sm:text-sm">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#dfc89d] font-semibold">
                    {paymentMethod} Instructions
                  </p>
                  <p className="text-[#d6ccbe]">
                    Send <strong>{formatPKR(total)}</strong> via {paymentMethod} and share the
                    transaction screenshot with our WhatsApp team after placing your order:
                  </p>
                  <div className="flex items-center justify-between bg-white/8 border border-white/12 rounded-lg px-3.5 py-2.5">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#c9a86a]">
                        {paymentMethod === 'JazzCash'
                          ? PAYMENT_DETAILS.jazzCash.accountTitle
                          : PAYMENT_DETAILS.easyPaisa.accountTitle}
                      </span>
                      <span className="font-semibold text-base tracking-wide">
                        {paymentMethod === 'JazzCash'
                          ? PAYMENT_DETAILS.jazzCash.number
                          : PAYMENT_DETAILS.easyPaisa.number}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `${paymentMethod} number`,
                          paymentMethod === 'JazzCash'
                            ? PAYMENT_DETAILS.jazzCash.number
                            : PAYMENT_DETAILS.easyPaisa.number,
                          'wallet'
                        )
                      }
                      className="px-3 py-1.5 rounded-lg bg-[#c9a86a]/20 text-[#dfc89d] hover:bg-[#c9a86a] hover:text-[#14110f] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                    >
                      {copiedKey === 'wallet' ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {paymentMethod === 'COD' && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#f3e4df]/65 border border-[#d7b2a6]/60 text-xs text-[#5b3d35]">
                  <Truck className="w-4 h-4 text-[#9c7432] shrink-0 mt-0.5" />
                  <span>
                    Our team will confirm your order via WhatsApp/SMS before dispatch. Please keep
                    exact cash ready at the time of delivery. Karachi orders arrive within{' '}
                    {STORE_CONFIG.deliveryEstimateKarachi}.
                  </span>
                </div>
              )}
            </section>

            {error && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <p>{error}</p>
                  <a
                    href={getCartWhatsAppUrl(items, total)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold underline text-[#14783c]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Order Directly on WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-6 sm:p-7 shadow-[var(--shadow-card)] space-y-5">
            <h2 className="font-serif text-2xl font-medium text-[#181512] pb-3 border-b border-[#efe7db]">
              Order Summary ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>

            <ul className="space-y-3.5 max-h-72 overflow-y-auto subtle-scrollbar pr-1">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-center gap-3">
                  <div className="relative w-14 h-16 rounded-lg overflow-hidden bg-[#f2ece1] shrink-0">
                    <img
                      src={getProductImage(product.images, 0)}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute -top-0 -right-0 bg-[#181512] text-[#dfc89d] text-[10px] font-semibold px-1.5 rounded-bl-lg">
                      {quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-base text-[#181512] truncate">{product.name}</p>
                    <p className="text-[11px] text-[#8a8076]">{product.category}</p>
                  </div>
                  <span className="text-sm font-semibold text-[#181512] shrink-0">
                    {formatPKR(product.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#efe7db] space-y-2 text-sm">
              <div className="flex justify-between text-[#5c534a]">
                <span>Subtotal</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5c534a]">
                <span>Delivery ({finalCity || 'Pakistan'})</span>
                <span>{shippingFee === 0 ? 'Free' : formatPKR(shippingFee)}</span>
              </div>
              <div className="pt-3 border-t border-[#efe7db] flex justify-between text-lg font-semibold text-[#181512]">
                <span>Total Payable</span>
                <span>{formatPKR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-[#181512] hover:bg-[#9c7432] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors disabled:opacity-55 shadow-sm"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Placing Order...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  Place Order • {formatPKR(total)}
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#6e655d]">
              <ShieldCheck className="w-4 h-4 text-[#9c7432]" />
              Inspected &amp; carefully packed in Karachi
            </div>
          </aside>
        </form>
      </div>
    </div>
  )
}
