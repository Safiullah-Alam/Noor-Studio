import { Filter, Search, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { ProductCardSkeleton } from '../components/ProductCardSkeleton'
import { PRODUCT_CATEGORIES } from '../lib/config'
import { getEffectiveDiscount, isBridalCategory } from '../lib/format'
import { fetchStorefrontProducts } from '../lib/products'
import type { Product } from '../types'

type CollectionFilter = 'all' | 'bridal' | 'non-bridal'
type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'discount'
type PriceRangeId = 'all' | 'under-5k' | '5k-15k' | '15k-35k' | '35k-plus'

const PRICE_RANGES: { id: PriceRangeId; label: string; min: number; max: number }[] = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-5k', label: 'Under Rs. 5,000', min: 0, max: 5000 },
  { id: '5k-15k', label: 'Rs. 5,000 – 15,000', min: 5000, max: 15000 },
  { id: '15k-35k', label: 'Rs. 15,000 – 35,000', min: 15000, max: 35000 },
  { id: '35k-plus', label: 'Rs. 35,000+', min: 35000, max: Infinity },
]

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [usingFallback, setUsingFallback] = useState(false)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const initialCategory = searchParams.get('category') || 'All'
  const initialCollection = (searchParams.get('collection') as CollectionFilter) || 'all'
  const initialSearch = searchParams.get('search') || ''
  const initialSort = (searchParams.get('sort') as SortOption) || 'newest'

  const [category, setCategory] = useState<string>(initialCategory)
  const [collection, setCollection] = useState<CollectionFilter>(
    ['all', 'bridal', 'non-bridal'].includes(initialCollection) ? initialCollection : 'all'
  )
  const [priceRange, setPriceRange] = useState<PriceRangeId>('all')
  const [search, setSearch] = useState<string>(initialSearch)
  const [sort, setSort] = useState<SortOption>(initialSort)
  const [codOnly, setCodOnly] = useState(false)

  useEffect(() => {
    const paramCat = searchParams.get('category')
    const paramCol = searchParams.get('collection') as CollectionFilter | null
    const paramSearch = searchParams.get('search')
    if (paramCat) setCategory(paramCat)
    if (paramCol && ['all', 'bridal', 'non-bridal'].includes(paramCol)) {
      setCollection(paramCol)
    }
    if (paramSearch !== null) setSearch(paramSearch)
  }, [searchParams])

  useEffect(() => {
    let active = true
    fetchStorefrontProducts().then((res) => {
      if (!active) return
      setProducts(res.products)
      setUsingFallback(res.usingFallback)
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [])

  const availableCategories = useMemo(() => {
    const set = new Set<string>(PRODUCT_CATEGORIES)
    products.forEach((p) => {
      if (p.category) set.add(p.category)
    })
    return ['All', ...Array.from(set)]
  }, [products])

  const filteredProducts = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === priceRange) || PRICE_RANGES[0]
    const q = search.trim().toLowerCase()

    const list = products.filter((p) => {
      if (category !== 'All' && p.category.toLowerCase() !== category.toLowerCase()) return false
      if (collection === 'bridal' && !isBridalCategory(p.category)) return false
      if (collection === 'non-bridal' && isBridalCategory(p.category)) return false
      if (p.price < range.min || p.price > range.max) return false
      if (codOnly && !p.is_cod_available) return false
      if (q) {
        const hay = `${p.name} ${p.category} ${p.description}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    return [...list].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'discount') return getEffectiveDiscount(b) - getEffectiveDiscount(a)
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    })
  }, [products, category, collection, priceRange, search, sort, codOnly])

  const clearFilters = () => {
    setCategory('All')
    setCollection('all')
    setPriceRange('all')
    setSearch('')
    setCodOnly(false)
    setSort('newest')
    setSearchParams({})
  }

  const hasActiveFilters =
    category !== 'All' ||
    collection !== 'all' ||
    priceRange !== 'all' ||
    search.trim() !== '' ||
    codOnly

  const FilterPanel = (
    <div className="space-y-7">
      {/* Collection (Bridal / Non-Bridal) */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#181512] mb-3">
          Collection
        </h3>
        <div className="grid grid-cols-3 gap-1.5 bg-[#f2ece1] p-1 rounded-xl">
          {[
            { id: 'all', label: 'All' },
            { id: 'bridal', label: 'Bridal' },
            { id: 'non-bridal', label: 'Non-Bridal' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setCollection(opt.id as CollectionFilter)}
              className={`py-2 rounded-lg text-[11px] font-medium transition-all ${
                collection === opt.id
                  ? 'bg-[#181512] text-[#dfc89d] shadow-xs'
                  : 'text-[#5c534a] hover:text-[#181512]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#181512] mb-3">
          Category
        </h3>
        <div className="flex flex-col gap-1">
          {availableCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors text-left ${
                category === cat
                  ? 'bg-[#f3e4df] text-[#181512] font-medium border border-[#d7b2a6]/60'
                  : 'text-[#5c534a] hover:bg-[#f2ece1]'
              }`}
            >
              <span>{cat}</span>
              <span className="text-[11px] text-[#8a8076]">
                {cat === 'All'
                  ? products.length
                  : products.filter((p) => p.category.toLowerCase() === cat.toLowerCase()).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#181512] mb-3">
          Price Range
        </h3>
        <div className="flex flex-col gap-1.5">
          {PRICE_RANGES.map((range) => (
            <label
              key={range.id}
              className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-[#f2ece1]/70 cursor-pointer text-sm text-[#4a433d]"
            >
              <input
                type="radio"
                name="priceRange"
                checked={priceRange === range.id}
                onChange={() => setPriceRange(range.id)}
                className="accent-[#9c7432] w-4 h-4"
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* COD Toggle */}
      <div className="pt-4 border-t border-[#e6ddd0]">
        <label className="flex items-center justify-between gap-3 cursor-pointer">
          <span className="text-sm font-medium text-[#181512]">COD Available Only</span>
          <input
            type="checkbox"
            checked={codOnly}
            onChange={(e) => setCodOnly(e.target.checked)}
            className="accent-[#9c7432] w-4.5 h-4.5 rounded"
          />
        </label>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearFilters}
          className="w-full py-2.5 rounded-xl border border-[#d6c9b8] text-xs font-medium uppercase tracking-[0.16em] text-[#5c534a] hover:bg-[#181512] hover:text-[#dfc89d] hover:border-[#181512] transition-colors"
        >
          Reset All Filters
        </button>
      )}
    </div>
  )

  return (
    <div className="bg-[#faf7f2] min-h-screen">
      {/* Banner */}
      <div className="bg-[#181512] text-[#faf7f2] border-b border-[#c9a86a]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#c9a86a] font-medium">
            The Noor Studio Collection
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium mt-2">
            {collection === 'bridal'
              ? 'The Bridal Edit'
              : collection === 'non-bridal'
                ? 'Non-Bridal & Festive'
                : category !== 'All'
                  ? category
                  : 'All Jewellery'}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#cbc0b1] max-w-xl mx-auto font-light">
            Handcrafted kundan, antique gold, and pearl pieces — available with Cash on Delivery
            across Pakistan.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#9c7432] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bridal sets, jhumkas, rings..."
              className="w-full pl-11 pr-10 py-2.5 rounded-full bg-[#fffdf9] border border-[#dfd5c7] text-sm text-[#181512] placeholder:text-[#9b9086] focus:outline-none focus:border-[#c9a86a]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8a8076] hover:text-[#181512]"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#fffdf9] border border-[#dfd5c7] text-xs font-medium uppercase tracking-[0.14em] text-[#181512]"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#9c7432]" />
              Filters
            </button>

            <div className="flex items-center gap-2 ml-auto">
              <span className="hidden sm:inline text-xs text-[#6e655d]">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
              </span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                aria-label="Sort products"
                className="px-4 py-2.5 rounded-full bg-[#fffdf9] border border-[#dfd5c7] text-xs sm:text-sm text-[#181512] focus:outline-none focus:border-[#c9a86a]"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active filter notice */}
        {usingFallback && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-[#f3e4df]/70 border border-[#d7b2a6]/60 text-xs text-[#5b3d35]">
            Displaying curated lookbook preview items. Add live products to Supabase from the{' '}
            <a href="/admin" className="underline font-medium">
              Admin Panel
            </a>{' '}
            to replace these automatically.
          </div>
        )}

        <div className="flex gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0 sticky top-28 bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-6 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2 mb-5 pb-3 border-b border-[#efe7db]">
              <Filter className="w-4 h-4 text-[#9c7432]" />
              <h2 className="font-serif text-xl font-medium text-[#181512]">Refine Search</h2>
            </div>
            {FilterPanel}
          </aside>

          {/* Grid */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] py-16 px-6 text-center">
                <p className="font-serif text-3xl text-[#181512]">No pieces match your filters</p>
                <p className="text-sm text-[#6e655d] mt-2">
                  Try clearing a filter or searching with another term.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 px-6 py-2.5 rounded-full bg-[#181512] text-[#faf7f2] text-xs font-medium uppercase tracking-[0.18em] hover:bg-[#9c7432] transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="absolute inset-0 bg-[#181512]/55 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <aside className="relative z-10 w-[86vw] max-w-sm bg-[#fffdf9] h-full flex flex-col shadow-2xl animate-slide-in-right">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#e6ddd0]">
              <h2 className="font-serif text-2xl text-[#181512]">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 text-[#6e655d] hover:text-[#181512]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto subtle-scrollbar p-5">{FilterPanel}</div>
            <div className="p-4 border-t border-[#e6ddd0]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3 rounded-xl bg-[#181512] text-[#faf7f2] text-xs font-medium uppercase tracking-[0.18em]"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
