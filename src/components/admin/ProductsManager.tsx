import { Edit3, Plus, Search, Sparkles, Trash2, Truck } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCT_CATEGORIES } from '../../lib/config'
import { formatPKR, getEffectiveDiscount, getProductImage } from '../../lib/format'
import type { Product } from '../../types'

interface ProductsManagerProps {
  products: Product[]
  loading: boolean
  onAdd: () => void
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
}

export function ProductsManager({
  products,
  loading,
  onAdd,
  onEdit,
  onDelete,
}: ProductsManagerProps) {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')

  const categories = useMemo(() => {
    const set = new Set<string>(PRODUCT_CATEGORIES)
    products.forEach((p) => set.add(p.category))
    return ['All', ...Array.from(set)]
  }, [products])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return products.filter((p) => {
      if (categoryFilter !== 'All' && p.category !== categoryFilter) return false
      if (q && !`${p.name} ${p.category}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [products, search, categoryFilter])

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-[#9c7432] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#fffdf9] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-[#fffdf9] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#181512] hover:bg-[#9c7432] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.18em] transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-12 text-center text-sm text-[#6e655d]">
          Loading products from Supabase...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] py-16 px-6 text-center">
          <Sparkles className="w-8 h-8 text-[#c9a86a] mx-auto mb-3" />
          <p className="font-serif text-2xl text-[#181512]">
            {products.length === 0 ? 'Your catalog is empty' : 'No matching products'}
          </p>
          <p className="text-sm text-[#6e655d] mt-1.5">
            {products.length === 0
              ? 'Click "Add Product" to upload jewellery photos straight to Supabase Storage.'
              : 'Try a different search keyword or category.'}
          </p>
          {products.length === 0 && (
            <button
              type="button"
              onClick={onAdd}
              className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#181512] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.18em]"
            >
              <Plus className="w-4 h-4" />
              Add First Product
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] overflow-hidden shadow-[var(--shadow-card)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#f4eee4] text-[11px] uppercase tracking-[0.16em] text-[#5c534a]">
                  <tr>
                    <th className="py-3.5 px-5 font-semibold">Product</th>
                    <th className="py-3.5 px-4 font-semibold">Category</th>
                    <th className="py-3.5 px-4 font-semibold">Price</th>
                    <th className="py-3.5 px-4 font-semibold">Stock</th>
                    <th className="py-3.5 px-4 font-semibold">Flags</th>
                    <th className="py-3.5 px-5 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#efe7db]">
                  {filtered.map((product) => {
                    const discount = getEffectiveDiscount(product)
                    return (
                      <tr key={product.id} className="hover:bg-[#faf7f2]/80 transition-colors">
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-3.5">
                            <img
                              src={getProductImage(product.images, 0)}
                              alt={product.name}
                              className="w-12 h-14 rounded-lg object-cover bg-[#f2ece1] shrink-0"
                            />
                            <div className="min-w-0">
                              <Link
                                to={`/product/${product.id}`}
                                target="_blank"
                                className="font-serif text-lg text-[#181512] hover:text-[#9c7432] line-clamp-1"
                              >
                                {product.name}
                              </Link>
                              <p className="text-[11px] text-[#8a8076]">
                                {product.images?.length || 0} image
                                {(product.images?.length || 0) === 1 ? '' : 's'}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-[#4a433d]">{product.category}</td>
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-[#181512]">
                            {formatPKR(product.price)}
                          </div>
                          {product.original_price && product.original_price > product.price && (
                            <div className="text-[11px] text-[#8a8076] line-through">
                              {formatPKR(product.original_price)}
                            </div>
                          )}
                          {discount > 0 && (
                            <span className="inline-block mt-0.5 text-[10px] font-semibold text-[#7d5b22]">
                              -{discount}% OFF
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              product.stock <= 0
                                ? 'bg-rose-50 text-rose-700'
                                : product.stock <= 5
                                  ? 'bg-amber-50 text-amber-800'
                                  : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            {product.stock <= 0 ? 'Out of stock' : `${product.stock} in stock`}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex flex-wrap gap-1.5">
                            {product.is_cod_available && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] bg-[#f2ece1] text-[#5c534a]">
                                <Truck className="w-3 h-3" /> COD
                              </span>
                            )}
                            {product.is_featured && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#f3e4df] text-[#7c3d2d] font-medium">
                                Featured
                              </span>
                            )}
                            {product.is_new && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#181512] text-[#dfc89d] font-medium">
                                New
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onEdit(product)}
                              className="p-2 rounded-lg text-[#5c534a] hover:bg-[#f2ece1] hover:text-[#9c7432] transition-colors"
                              aria-label={`Edit ${product.name}`}
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDelete(product)}
                              className="p-2 rounded-lg text-[#5c534a] hover:bg-rose-50 hover:text-rose-600 transition-colors"
                              aria-label={`Delete ${product.name}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card List */}
          <div className="md:hidden space-y-3">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-4 shadow-[var(--shadow-card)] flex gap-3.5"
              >
                <img
                  src={getProductImage(product.images, 0)}
                  alt={product.name}
                  className="w-20 h-24 rounded-xl object-cover bg-[#f2ece1] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#9c7432] font-medium">
                    {product.category}
                  </p>
                  <h3 className="font-serif text-lg text-[#181512] leading-snug line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-sm font-semibold text-[#181512]">
                      {formatPKR(product.price)}
                    </span>
                    <span className="text-xs text-[#6e655d]">• Stock: {product.stock}</span>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(product)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#f2ece1] text-[#181512] text-xs font-medium"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(product)}
                      className="inline-flex items-center justify-center p-2 rounded-lg bg-rose-50 text-rose-600"
                      aria-label={`Delete ${product.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
