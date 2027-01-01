import {
  ArrowRight,
  Award,
  MessageCircle,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BestSellersCarousel } from '../components/BestSellersCarousel'
import { CollectionGrid } from '../components/CollectionGrid'
import { HeroBanner } from '../components/HeroBanner'
import { ProductCard } from '../components/ProductCard'
import { ProductCardSkeleton } from '../components/ProductCardSkeleton'
import { STORE_CONFIG } from '../lib/config'
import { getWhatsAppUrl } from '../lib/format'
import { fetchStorefrontProducts } from '../lib/products'
import type { Product } from '../types'

const TESTIMONIALS = [
  {
    name: 'Hira Salman',
    city: 'Karachi',
    occasion: 'Nikah Bride',
    quote:
      'My Mehar Kundan set arrived in keepsake packaging within two days in Clifton. Every pearl and stone looked genuinely couture.',
  },
  {
    name: 'Areeba Tariq',
    city: 'Lahore',
    occasion: 'Barat Guest',
    quote:
      'Ordered chandelier jhumkas via WhatsApp with COD. The team shared live videos before dispatch and the gold finish exceeded expectations.',
  },
  {
    name: 'Mahnoor Raza',
    city: 'Islamabad',
    occasion: 'Walima Bride',
    quote:
      'Refined and remarkably lightweight for a full wedding evening. The Noor Studio understands understated Pakistani bridal luxury.',
  },
]

export function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetchStorefrontProducts().then((res) => {
      if (!active) return
      setProducts(res.products)
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [])

  // Best Sellers: prioritize items marked as `is_featured`
  const bestSellers = useMemo(() => {
    const featured = products.filter((p) => p.is_featured)
    const pool = featured.length >= 4 ? featured : [...featured, ...products.filter((p) => !p.is_featured)]
    return pool.slice(0, 8)
  }, [products])

  // New Arrivals: latest 4 items
  const newArrivals = useMemo(() => {
    const marked = products.filter((p) => p.is_new)
    const pool = marked.length > 0 ? marked : products
    return pool.slice(0, 4)
  }, [products])

  const whatsappUrl = getWhatsAppUrl(
    `Assalam-o-Alaikum ${STORE_CONFIG.name}! ✨ I'd love assistance choosing jewellery.`
  )

  return (
    <div className="bg-[#faf7f2]">
      {/* 1. HERO BANNER (~50vh) */}
      <HeroBanner />

      {/* 2. BEST-SELLING PRODUCTS CAROUSEL */}
      <BestSellersCarousel products={bestSellers} loading={loading} />

      {/* 3. SHOP BY COLLECTION / ALL CATEGORIES */}
      <CollectionGrid products={products} />

      {/* 4. NEW ARRIVALS (concise 4-card grid) */}
      {(loading || newArrivals.length > 0) && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
          <div className="flex items-end justify-between gap-4 mb-7 sm:mb-9">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#9c7432] font-medium">
                Just Landed
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#181512] mt-1">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/shop?sort=newest"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-[#7d5b22] hover:text-[#181512] transition-colors shrink-0"
            >
              See All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : newArrivals.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>
      )}

      {/* 5. TRUST & SERVICE PILLARS */}
      <section className="border-y border-[#e6ddd0] bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                icon: Truck,
                title: 'Nationwide COD',
                sub: 'Karachi 1–2 days • All Pakistan 3–5 days',
              },
              {
                icon: Award,
                title: 'Artisan Craft',
                sub: 'Hand-set kundan, polki & pearl work',
              },
              {
                icon: ShieldCheck,
                title: 'Quality Checked',
                sub: 'Packed in velvet keepsake boxes',
              },
              {
                icon: MessageCircle,
                title: 'WhatsApp Styling',
                sub: 'Live video previews before dispatch',
              },
            ].map(({ icon: Icon, title, sub }) => (
              <div key={title} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#f3e4df]/80 border border-[#e6ddd0] flex items-center justify-center shrink-0">
                  <Icon className="w-4.5 h-4.5 text-[#9c7432]" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#181512]">{title}</h3>
                  <p className="text-xs text-[#6e655d] mt-0.5 leading-snug">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLIENT REVIEWS */}
      <section className="bg-[#faf7f2] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-9">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#9c7432] font-medium">
              Client Reviews
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#181512] mt-1">
              Loved by Brides Across Pakistan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-6 sm:p-7 shadow-[var(--shadow-card)] flex flex-col"
              >
                <div className="flex gap-1 text-[#c9a86a] mb-3.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#c9a86a]" />
                  ))}
                </div>
                <p className="font-serif text-lg sm:text-xl italic leading-relaxed text-[#292521] flex-1">
                  “{item.quote}”
                </p>
                <footer className="mt-5 pt-3.5 border-t border-[#efe7db]">
                  <p className="text-sm font-semibold text-[#181512]">{item.name}</p>
                  <p className="text-xs text-[#9c7432]">
                    {item.occasion} • {item.city}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SIMPLE WHATSAPP CONCIERGE CALLOUT */}
      <section className="bg-[#f3e4df]/55 border-t border-[#e6d5cd] py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9c7432] font-medium">
            Need Styling Advice?
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#181512] mt-1.5">
            Personal Help via WhatsApp
          </h2>
          <p className="mt-2.5 text-sm text-[#5c534a] max-w-lg mx-auto">
            Request close-up videos, match sets to your outfit, or place your order directly with
            our Karachi team.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1fa855] hover:bg-[#199148] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp {STORE_CONFIG.displayPhone}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#181512] text-[#181512] hover:bg-[#181512] hover:text-[#dfc89d] text-xs font-medium uppercase tracking-[0.18em] transition-colors"
            >
              Contact &amp; FAQs
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
