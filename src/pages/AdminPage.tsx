import {
  AlertTriangle,
  Banknote,
  ExternalLink,
  Gem,
  LogOut,
  Package,
  RefreshCw,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AdminLogin } from '../components/admin/AdminLogin'
import { OrdersManager } from '../components/admin/OrdersManager'
import { ProductFormModal } from '../components/admin/ProductFormModal'
import { ProductsManager } from '../components/admin/ProductsManager'
import { BrandLogo } from '../components/BrandLogo'
import { useAdminAuth } from '../context/AdminAuthContext'
import { useToast } from '../context/ToastContext'
import { formatPKR } from '../lib/format'
import { fetchOrders, updateOrderStatus } from '../lib/orders'
import { deleteProduct, fetchAdminProducts } from '../lib/products'
import { deleteProductImageByUrl } from '../lib/storage'
import type { Order, OrderStatus, Product } from '../types'

type AdminTab = 'products' | 'orders'

export function AdminPage() {
  const { isAuthenticated, userEmail, loading: authLoading, logout } = useAdminAuth()
  const { showToast } = useToast()

  const [tab, setTab] = useState<AdminTab>('products')
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [dbError, setDbError] = useState<string | null>(null)

  const [modalOpen, setModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null)
  const [deletingBusy, setDeletingBusy] = useState(false)
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null)

  const loadData = useCallback(async () => {
    setLoading(true)
    setDbError(null)
    const [prodsResult, ordsResult] = await Promise.allSettled([
      fetchAdminProducts(),
      fetchOrders(),
    ])

    const errors: string[] = []
    if (prodsResult.status === 'fulfilled') {
      setProducts(prodsResult.value)
    } else {
      const msg =
        prodsResult.reason instanceof Error
          ? prodsResult.reason.message
          : 'Unable to load products table.'
      errors.push(msg)
    }

    if (ordsResult.status === 'fulfilled') {
      setOrders(ordsResult.value)
    } else {
      const msg =
        ordsResult.reason instanceof Error
          ? ordsResult.reason.message
          : 'Unable to load orders table.'
      errors.push(msg)
    }

    if (errors.length > 0) {
      setDbError(errors.join(' • '))
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (isAuthenticated) {
      loadData()
    }
  }, [isAuthenticated, loadData])

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center">
        <p className="text-sm text-[#6e655d]">Checking admin session...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <AdminLogin />
  }

  const handleOpenAdd = () => {
    setEditingProduct(null)
    setModalOpen(true)
  }

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product)
    setModalOpen(true)
  }

  const handleSaved = (saved: Product, isNew: boolean) => {
    setProducts((prev) =>
      isNew ? [saved, ...prev] : prev.map((p) => (p.id === saved.id ? saved : p))
    )
    setModalOpen(false)
    setEditingProduct(null)
  }

  const handleConfirmDelete = async () => {
    if (!deletingProduct) return
    setDeletingBusy(true)
    try {
      await deleteProduct(deletingProduct.id)
      // Best-effort cleanup of images stored in our Supabase bucket
      if (deletingProduct.images?.length) {
        await Promise.allSettled(deletingProduct.images.map((url) => deleteProductImageByUrl(url)))
      }
      setProducts((prev) => prev.filter((p) => p.id !== deletingProduct.id))
      showToast(`Deleted "${deletingProduct.name}"`, 'success')
      setDeletingProduct(null)
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Delete failed', 'error')
    } finally {
      setDeletingBusy(false)
    }
  }

  const handleUpdateOrderStatus = async (orderId: string, status: OrderStatus) => {
    setUpdatingOrderId(orderId)
    try {
      const updated = await updateOrderStatus(orderId, status)
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)))
      showToast(`Order marked as "${status}"`, 'success')
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update status', 'error')
    } finally {
      setUpdatingOrderId(null)
    }
  }

  const totalRevenue = orders
    .filter((o) => o.status.toLowerCase() !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0)
  const pendingOrders = orders.filter((o) => o.status.toLowerCase() === 'pending').length
  const lowStockCount = products.filter((p) => p.stock <= 3).length

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1c1917]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-[#181512] text-[#faf7f2] border-b border-[#c9a86a]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo variant="emblem" className="w-9 h-9" />
            <div className="leading-none truncate">
              <span className="block font-serif text-lg sm:text-xl tracking-wide text-[#dfc89d]">
                The Noor Studio
              </span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#a99e91] mt-0.5">
                Admin Dashboard
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#c9a86a]/35 text-xs text-[#dfc89d] hover:bg-[#c9a86a] hover:text-[#14110f] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Store
            </Link>
            <button
              type="button"
              onClick={loadData}
              className="p-2 rounded-lg text-[#cfc4b4] hover:bg-white/10 hover:text-[#dfc89d] transition-colors"
              aria-label="Refresh data"
              title="Refresh data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-rose-600/80 text-xs text-[#faf7f2] transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 space-y-7">
        {/* Welcome */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#9c7432] font-medium">
              Signed in as {userEmail || 'Admin'}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#181512] mt-1">
              Studio Overview
            </h1>
          </div>
          <Link
            to="/"
            className="sm:hidden inline-flex items-center gap-1.5 text-xs text-[#9c7432] underline"
          >
            View live storefront <ExternalLink className="w-3 h-3" />
          </Link>
        </div>

        {/* Setup Error Banner */}
        {dbError && (
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm">
              <p className="font-semibold">Supabase Database Setup Needed</p>
              <p className="text-amber-900">{dbError}</p>
              <p className="text-amber-800">
                Open your Supabase Dashboard → <strong>SQL Editor</strong> and run the script at{' '}
                <code className="bg-amber-100 px-1.5 py-0.5 rounded">supabase/schema.sql</code> to
                create the <code className="bg-amber-100 px-1 rounded">products</code> &amp;{' '}
                <code className="bg-amber-100 px-1 rounded">orders</code> tables and storage
                policies, then click Refresh.
              </p>
            </div>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {[
            {
              label: 'Total Products',
              value: String(products.length),
              sub: lowStockCount > 0 ? `${lowStockCount} low/out of stock` : 'All well stocked',
              icon: Gem,
            },
            {
              label: 'Total Orders',
              value: String(orders.length),
              sub: `${pendingOrders} pending confirmation`,
              icon: ShoppingBag,
            },
            {
              label: 'Pending Orders',
              value: String(pendingOrders),
              sub: 'Awaiting WhatsApp check',
              icon: Package,
            },
            {
              label: 'Gross Revenue',
              value: formatPKR(totalRevenue),
              sub: 'Excludes cancelled orders',
              icon: Banknote,
            },
          ].map(({ label, value, sub, icon: Icon }) => (
            <div
              key={label}
              className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-4 sm:p-5 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#7c6f60] font-medium">
                  {label}
                </span>
                <div className="w-8 h-8 rounded-lg bg-[#f3e4df] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#9c7432]" />
                </div>
              </div>
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#181512] mt-2 truncate">
                {value}
              </p>
              <p className="text-[11px] text-[#8a8076] mt-0.5 truncate">{sub}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-[#e6ddd0]">
          {[
            { id: 'products' as AdminTab, label: `Products (${products.length})`, icon: Sparkles },
            {
              id: 'orders' as AdminTab,
              label: `Orders (${orders.length})`,
              badge: pendingOrders,
              icon: ShoppingBag,
            },
          ].map(({ id, label, badge, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
                tab === id
                  ? 'border-[#9c7432] text-[#181512]'
                  : 'border-transparent text-[#6e655d] hover:text-[#181512]'
              }`}
            >
              <Icon className="w-4 h-4 text-[#9c7432]" />
              <span>{label}</span>
              {typeof badge === 'number' && badge > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-semibold">
                  {badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Active Panel */}
        {tab === 'products' ? (
          <ProductsManager
            products={products}
            loading={loading}
            onAdd={handleOpenAdd}
            onEdit={handleOpenEdit}
            onDelete={(p) => setDeletingProduct(p)}
          />
        ) : (
          <OrdersManager
            orders={orders}
            loading={loading}
            updatingOrderId={updatingOrderId}
            onUpdateStatus={handleUpdateOrderStatus}
          />
        )}
      </main>

      {/* Product Form Modal */}
      {modalOpen && (
        <ProductFormModal
          product={editingProduct}
          onClose={() => {
            setModalOpen(false)
            setEditingProduct(null)
          }}
          onSaved={handleSaved}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deletingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#181512]/60 backdrop-blur-xs"
            onClick={() => !deletingBusy && setDeletingProduct(null)}
          />
          <div className="relative z-10 w-full max-w-md bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-6 shadow-2xl space-y-4">
            <h2 className="font-serif text-2xl text-[#181512]">Delete Product?</h2>
            <p className="text-sm text-[#5c534a]">
              Are you sure you want to permanently remove{' '}
              <strong className="text-[#181512]">{deletingProduct.name}</strong> and its stored
              images? This cannot be undone.
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={deletingBusy}
                onClick={() => setDeletingProduct(null)}
                className="px-4 py-2.5 rounded-xl border border-[#d6c9b8] text-xs font-medium text-[#5c534a]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deletingBusy}
                onClick={handleConfirmDelete}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold uppercase tracking-wider disabled:opacity-55"
              >
                {deletingBusy ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
