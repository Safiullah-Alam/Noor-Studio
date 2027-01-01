import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CATEGORY_SHOWCASE } from '../lib/config'
import type { Product } from '../types'

interface CollectionGridProps {
  products: Product[]
}

export function CollectionGrid({ products }: CollectionGridProps) {
  return (
    <section
      id="collections"
      className="bg-[#f4eee4]/70 border-y border-[#e6ddd0] py-14 sm:py-18 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#9c7432] font-medium">
              Our Collections
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#181512] mt-1">
              Shop by Collection
            </h2>
            <p className="text-sm text-[#6e655d] mt-1.5 max-w-xl">
              From heirloom bridal sets to everyday fine jewellery — find pieces crafted for every
              moment.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-[#7d5b22] hover:text-[#181512] transition-colors shrink-0"
          >
            Browse All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Bridal vs Non-Bridal Quick Split */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5 mb-6 sm:mb-8">
          <Link
            to="/shop?collection=bridal"
            className="group flex items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-[#181512] text-[#faf7f2] border border-[#c9a86a]/30 hover:border-[#c9a86a] transition-colors"
          >
            <div>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#c9a86a] font-medium">
                Nikah • Barat • Walima
              </span>
              <span className="block font-serif text-2xl text-[#fffdf9] mt-0.5">
                Bridal Jewellery
              </span>
            </div>
            <span className="w-9 h-9 rounded-full bg-[#c9a86a]/20 text-[#dfc89d] group-hover:bg-[#c9a86a] group-hover:text-[#14110f] flex items-center justify-center transition-colors shrink-0">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
          <Link
            to="/shop?collection=non-bridal"
            className="group flex items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-[#fffdf9] text-[#181512] border border-[#e6ddd0] hover:border-[#c9a86a] transition-colors"
          >
            <div>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#9c7432] font-medium">
                Festive • Formal • Everyday
              </span>
              <span className="block font-serif text-2xl text-[#181512] mt-0.5">
                Non-Bridal &amp; Everyday
              </span>
            </div>
            <span className="w-9 h-9 rounded-full bg-[#f2ece1] text-[#7d5b22] group-hover:bg-[#181512] group-hover:text-[#dfc89d] flex items-center justify-center transition-colors shrink-0">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>

        {/* All Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {CATEGORY_SHOWCASE.map((cat) => {
            const count = products.filter(
              (p) => p.category.toLowerCase() === cat.name.toLowerCase()
            ).length

            return (
              <Link
                key={cat.name}
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#efe8dc] border border-[#e6ddd0] shadow-[var(--shadow-card)] hover:border-[#c9a86a]/80 transition-all"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110f]/82 via-[#14110f]/18 to-transparent" />

                {cat.isBridal && (
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#181512]/80 backdrop-blur-sm border border-[#c9a86a]/45 text-[10px] uppercase tracking-[0.16em] text-[#dfc89d] font-medium">
                    Bridal
                  </span>
                )}

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#e3d2b0] truncate">
                    {cat.subtitle}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl sm:text-2xl text-[#fffdf9] font-medium leading-tight">
                      {cat.name}
                    </h3>
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#fffdf9]/15 backdrop-blur-sm flex items-center justify-center text-[#fffdf9] group-hover:bg-[#c9a86a] group-hover:text-[#14110f] transition-colors shrink-0">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  {count > 0 && (
                    <p className="text-[10px] text-[#cfc4b4] mt-1">
                      {count} {count === 1 ? 'piece' : 'pieces'}
                    </p>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
