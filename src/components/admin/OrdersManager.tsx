import { Loader2, MapPin, MessageCircle, Package, Phone, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ORDER_STATUSES } from '../../lib/config'
import {
  formatPKR,
  formatShortDate,
  getOrderStatusMeta,
  getWhatsAppUrl,
  shortOrderRef,
} from '../../lib/format'
import type { Order, OrderStatus } from '../../types'

interface OrdersManagerProps {
  orders: Order[]
  loading: boolean
  updatingOrderId: string | null
  onUpdateStatus: (orderId: string, status: OrderStatus) => Promise<void>
}

export function OrdersManager({
  orders,
  loading,
  updatingOrderId,
  onUpdateStatus,
}: OrdersManagerProps) {
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return orders.filter((order) => {
      if (statusFilter !== 'all' && order.status.toLowerCase() !== statusFilter) return false
      if (q) {
        const hay = `${order.id} ${order.customer_name} ${order.phone} ${order.city} ${order.address}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [orders, statusFilter, search])

  return (
    <div className="space-y-5">
      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
        <div className="flex gap-1.5 overflow-x-auto pb-1 subtle-scrollbar">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              statusFilter === 'all'
                ? 'bg-[#181512] text-[#dfc89d]'
                : 'bg-[#fffdf9] border border-[#e6ddd0] text-[#5c534a] hover:border-[#c9a86a]'
            }`}
          >
            All ({orders.length})
          </button>
          {ORDER_STATUSES.map((s) => {
            const count = orders.filter((o) => o.status.toLowerCase() === s.value).length
            return (
              <button
                key={s.value}
                type="button"
                onClick={() => setStatusFilter(s.value)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  statusFilter === s.value
                    ? 'bg-[#181512] text-[#dfc89d]'
                    : 'bg-[#fffdf9] border border-[#e6ddd0] text-[#5c534a] hover:border-[#c9a86a]'
                }`}
              >
                {s.label} ({count})
              </button>
            )
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-[#9c7432] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, city..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#fffdf9] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
          />
        </div>
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-12 text-center text-sm text-[#6e655d]">
          Loading orders from Supabase...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] py-16 px-6 text-center">
          <Package className="w-8 h-8 text-[#c9a86a] mx-auto mb-3" />
          <p className="font-serif text-2xl text-[#181512]">
            {orders.length === 0 ? 'No orders yet' : 'No matching orders'}
          </p>
          <p className="text-sm text-[#6e655d] mt-1.5">
            {orders.length === 0
              ? 'Customer orders placed through Checkout will appear here in real time.'
              : 'Adjust your status filter or search query.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => {
            const meta = getOrderStatusMeta(order.status)
            const ref = shortOrderRef(order.id)
            const customerWa = getWhatsAppUrl(
              `Assalam-o-Alaikum ${order.customer_name}! ✨ This is The Noor Studio regarding your order ${ref} (${formatPKR(order.total)}).`
            )

            return (
              <article
                key={order.id}
                className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-5 sm:p-6 shadow-[var(--shadow-card)] space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#efe7db]">
                  <div>
                    <div className="flex items-center flex-wrap gap-2">
                      <span className="font-mono text-xs font-semibold text-[#181512] bg-[#f2ece1] px-2.5 py-1 rounded-md">
                        {ref}
                      </span>
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${meta.color}`}
                      >
                        {meta.label}
                      </span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#faf7f2] border border-[#e6ddd0] text-[#5c534a]">
                        {order.payment_method}
                      </span>
                    </div>
                    <p className="text-xs text-[#8a8076] mt-1.5">
                      {formatShortDate(order.created_at)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="relative flex items-center">
                      {updatingOrderId === order.id && (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#9c7432] mr-2" />
                      )}
                      <select
                        value={order.status.toLowerCase()}
                        disabled={updatingOrderId === order.id}
                        onChange={(e) => onUpdateStatus(order.id, e.target.value as OrderStatus)}
                        aria-label={`Update status for order ${ref}`}
                        className="px-3.5 py-2 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-xs font-medium text-[#181512] focus:outline-none focus:border-[#9c7432]"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <span className="text-lg font-semibold text-[#181512] pl-1">
                      {formatPKR(order.total)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  {/* Customer Info */}
                  <div className="lg:col-span-5 space-y-2 text-sm">
                    <p className="font-serif text-xl text-[#181512]">{order.customer_name}</p>
                    <p className="flex items-center gap-2 text-[#5c534a] text-xs">
                      <Phone className="w-3.5 h-3.5 text-[#9c7432] shrink-0" />
                      <span>{order.phone}</span>
                    </p>
                    <p className="flex items-start gap-2 text-[#5c534a] text-xs leading-relaxed">
                      <MapPin className="w-3.5 h-3.5 text-[#9c7432] shrink-0 mt-0.5" />
                      <span>
                        <strong>{order.city}</strong> — {order.address}
                      </span>
                    </p>
                    <div className="pt-1.5">
                      <a
                        href={customerWa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1fa855]/10 text-[#14783c] hover:bg-[#1fa855] hover:text-white text-xs font-medium transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        WhatsApp Customer
                      </a>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="lg:col-span-7 bg-[#faf7f2] rounded-xl p-4 border border-[#efe7db]">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#9c7432] font-semibold mb-2.5">
                      Items ({order.items?.length || 0})
                    </p>
                    <ul className="space-y-2">
                      {(order.items || []).map((item, idx) => (
                        <li
                          key={`${item.product_id}-${idx}`}
                          className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {item.image && (
                              <img
                                src={item.image}
                                alt=""
                                className="w-9 h-10 rounded-md object-cover bg-[#efe8dc] shrink-0"
                              />
                            )}
                            <span className="text-[#181512] truncate">
                              {item.name} <strong className="text-[#9c7432]">× {item.quantity}</strong>
                            </span>
                          </div>
                          <span className="font-medium text-[#181512] shrink-0">
                            {formatPKR(item.price * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
