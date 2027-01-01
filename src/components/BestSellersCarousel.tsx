import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { ProductCard } from './ProductCard'
import { ProductCardSkeleton } from './ProductCardSkeleton'

interface BestSellersCarouselProps {
  products: Product[]
  loading: boolean
}

export function BestSellersCarousel({ products, loading }: BestSellersCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const distance = Math.max(280, Math.round(el.clientWidth * 0.78))
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    })
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9c7432] font-medium">
            Customer Favourites
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#181512] mt-1">
            Our Best-Selling Pieces
          </h2>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll('left')}
              aria-label="Scroll best sellers left"
              className="w-10 h-10 rounded-full border border-[#d6c9b8] bg-[#fffdf9] text-[#181512] hover:bg-[#181512] hover:text-[#dfc89d] hover:border-[#181512] flex items-center justify-center transition-colors shadow-xs"
            >
              <ChevronLeft className="w-4.5 h-4.5" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              aria-label="Scroll best sellers right"
              className="w-10 h-10 rounded-full border border-[#d6c9b8] bg-[#fffdf9] text-[#181512] hover:bg-[#181512] hover:text-[#dfc89d] hover:border-[#181512] flex items-center justify-center transition-colors shadow-xs"
            >
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-[#7d5b22] hover:text-[#181512] transition-colors"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Horizontal Carousel (smooth swipe on mobile, arrow buttons on desktop) */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] py-12 px-6 text-center">
          <p className="font-serif text-2xl text-[#181512]">New pieces arriving soon</p>
          <p className="text-sm text-[#6e655d] mt-1">
            Check back shortly or browse our collections below.
          </p>
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="flex gap-3.5 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="snap-start shrink-0 w-[72vw] xs:w-[58vw] sm:w-[44%] md:w-[31%] lg:w-[23.5%]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
