import {
  ArrowRight,
  Award,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { InstagramIcon } from '../components/InstagramIcon'
import { ProductCard } from '../components/ProductCard'
import { ProductCardSkeleton } from '../components/ProductCardSkeleton'
import { CATEGORY_SHOWCASE, PRODUCT_CATEGORIES, STORE_CONFIG } from '../lib/config'
import { getWhatsAppUrl, isBridalCategory } from '../lib/format'
import { fetchStorefrontProducts } from '../lib/products'
import type { Product } from '../types'

const TESTIMONIALS = [
  {
    name: 'Hira Salman',
    city: 'Karachi',
    occasion: 'Nikah Bride',
    quote:
      'My Mehar Kundan set arrived in velvet heirloom packaging within two days in Clifton. Every pearl and stone looked genuinely couture — my guests could not stop asking where it was from.',
  },
  {
    name: 'Areeba Tariq',
    city: 'Lahore',
    occasion: 'Barat Guest',
    quote:
      'Ordered chandelier jhumkas and a choker via WhatsApp with COD. The team sent live videos before dispatch, and the antique gold finish exceeded all expectations.',
  },
  {
    name: 'Mahnoor Raza',
    city: 'Islamabad',
    occasion: 'Walima Bride',
    quote:
      'Subtle, refined, and remarkably lightweight for a full wedding evening. The Noor Studio understands understated Pakistani bridal luxury.',
  },
]

const INSTAGRAM_GALLERY = [
  { image: '/images/editorial-atelier.png', caption: 'Bridal detailing in antique kundan' },
  { image: '/images/cat-bridal.png', caption: 'The Nikah & Barat Heirloom Edit' },
  { image: '/images/cat-earrings.png', caption: 'Hand-wired pearl jhumkas' },
  { image: '/images/cat-bangles.png', caption: 'Stacked kundan kangans' },
  { image: '/images/cat-necklaces.png', caption: 'Layered festive rani haars' },
  { image: '/images/hero-bridal.png', caption: 'Crafted in our Karachi atelier' },
]

const HOME_FILTER_TABS = ['All', 'Bridal', ...PRODUCT_CATEGORIES.filter((c) => c !== 'Bridal Sets')]

export function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [usingFallback, setUsingFallback] = useState(false)
  const [activeTab, setActiveTab] = useState('All')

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

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((p) => {
      if (activeTab === 'All') return true
      if (activeTab === 'Bridal') return isBridalCategory(p.category)
      return p.category.toLowerCase() === activeTab.toLowerCase()
    })
    // Show featured items first, keeping order stable
    return [...filtered].sort((a, b) => Number(b.is_featured) - Number(a.is_featured)).slice(0, 8)
  }, [products, activeTab])

  const newArrivals = useMemo(() => {
    const list = products.filter((p) => p.is_new).slice(0, 4)
    return list.length > 0 ? list : products.slice(0, 4)
  }, [products])

  const bridalConsultUrl = getWhatsAppUrl(
    `Assalam-o-Alaikum ${STORE_CONFIG.name}! ✨ I'd love to book a quick WhatsApp bridal styling consultation.`
  )

  return (
    <div className="bg-[#faf7f2]">
      {/* PRODUCTS FIRST — Immediately visible above the fold on Mobile & Laptop */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-8 sm:pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 sm:mb-6">
          <div>
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#9c7432] font-medium">
              Karachi • Cash on Delivery Nationwide
            </p>
            <h1 className="font-serif text-2xl sm:text-4xl font-medium text-[#181512] mt-0.5">
              Shop Our Jewellery
            </h1>
            {usingFallback && (
              <p className="text-[11px] text-[#8a7d6d] mt-1">
                Showing curated lookbook preview — add live products via{' '}
                <Link to="/admin" className="underline text-[#9c7432]">
                  Admin Panel
                </Link>
                .
              </p>
            )}
          </div>
          <Link
            to="/shop"
            className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#7d5b22] hover:text-[#181512] transition-colors shrink-0"
          >
            View All ({products.length}) <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Quick Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 sm:mb-6 subtle-scrollbar">
          {HOME_FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors border ${
                activeTab === tab
                  ? 'bg-[#181512] text-[#dfc89d] border-[#181512]'
                  : 'bg-[#fffdf9] text-[#4a433d] border-[#e6ddd0] hover:border-[#c9a86a] hover:text-[#9c7432]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : visibleProducts.length === 0 ? (
          <div className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] py-14 px-6 text-center">
            <p className="font-serif text-2xl text-[#181512]">No pieces in {activeTab} yet</p>
            <p className="text-sm text-[#6e655d] mt-1.5">
              Browse another category or view the full collection.
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('All')}
              className="mt-5 px-6 py-2.5 rounded-full bg-[#181512] text-[#faf7f2] text-xs font-medium uppercase tracking-[0.18em]"
            >
              Show All Jewellery
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            to={
              activeTab === 'All'
                ? '/shop'
                : activeTab === 'Bridal'
                  ? '/shop?collection=bridal'
                  : `/shop?category=${encodeURIComponent(activeTab)}`
            }
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#181512] hover:bg-[#9c7432] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors shadow-sm"
          >
            Explore All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="bg-[#f4eee4]/75 border-y border-[#e6ddd0] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#9c7432] font-medium">
                Curated Categories
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#181512] mt-2">
                Shop by Category
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#7d5b22] hover:text-[#181512] transition-colors"
            >
              View All Pieces <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {CATEGORY_SHOWCASE.map((cat) => (
              <Link
                key={cat.name}
                to={
                  cat.isBridal
                    ? '/shop?collection=bridal'
                    : `/shop?category=${encodeURIComponent(cat.name)}`
                }
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#efe8dc] border border-[#e6ddd0] shadow-[var(--shadow-card)]"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110f]/82 via-[#14110f]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#dfc89d]">
                    {cat.subtitle}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#fffdf9] font-medium">
                      {cat.name}
                    </h3>
                    <span className="w-8 h-8 rounded-full bg-[#fffdf9]/15 backdrop-blur-sm flex items-center justify-center text-[#fffdf9] group-hover:bg-[#c9a86a] group-hover:text-[#14110f] transition-colors shrink-0">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      {!loading && newArrivals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#9c7432] font-medium">
                Just Landed
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#181512] mt-2">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/shop?sort=newest"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#7d5b22] hover:text-[#181512] transition-colors"
            >
              See Latest <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* FEATURED EDITORIAL BANNER (moved below products) */}
      <section className="relative overflow-hidden bg-[#14110f] text-[#faf7f2]">
        <img
          src="/images/hero-bridal.png"
          alt="The Noor Studio Bridal Kundan Collection"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14110f]/92 via-[#14110f]/70 to-[#14110f]/25" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#c9a86a]/45 bg-[#181512]/60 backdrop-blur-sm mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#dfc89d]" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#dfc89d] font-medium">
                Karachi Atelier • Est. Fine Heritage
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.08] text-[#fffdf9]">
              Heirloom Glow for Every{' '}
              <span className="italic gold-gradient-text font-normal">Celebration</span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#dfd6c8] leading-relaxed font-light">
              Exquisite Pakistani &amp; Indian bridal sets, kundan chokers, and pearl jhumkas —
              thoughtfully handcrafted and delivered nationwide with Cash on Delivery.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/shop?collection=bridal"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full gold-shimmer-bg text-[#14110f] text-xs font-semibold uppercase tracking-[0.2em] hover:brightness-105 transition-all shadow-lg"
              >
                The Bridal Edit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#dfc89d]/60 bg-[#14110f]/40 backdrop-blur-sm text-[#f7f1e6] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#dfc89d] hover:text-[#14110f] transition-colors"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / TRUST PILLARS */}
      <section className="border-b border-[#e6ddd0] bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                icon: Truck,
                title: 'Nationwide COD',
                sub: 'Karachi in 1–2 days, all Pakistan 3–5 days',
              },
              {
                icon: Award,
                title: 'Artisan Craftsmanship',
                sub: 'Hand-set kundan, polki & freshwater pearls',
              },
              {
                icon: ShieldCheck,
                title: 'Insured Packaging',
                sub: 'Signature velvet keepsake jewellery boxes',
              },
              {
                icon: MessageCircle,
                title: 'Bridal Concierge',
                sub: 'Live video previews on WhatsApp before dispatch',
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

      {/* ABOUT & BRIDAL EDITORIAL SPLIT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden bg-[#181512] text-[#faf7f2] border border-[#c9a86a]/25 shadow-[var(--shadow-luxury)]">
          <div className="relative min-h-[320px] lg:min-h-[480px] bg-[#2a241e]">
            <img
              src="/images/editorial-atelier.png"
              alt="Pakistani bridal jewellery detailing"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#c9a86a] font-medium">
              About The Noor Studio
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1] font-medium text-[#fffdf9] mt-3">
              Curated for Your <span className="italic text-[#dfc89d] font-normal">Nikah, Barat</span>{' '}
              &amp; Walima
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#cbc0b1] leading-relaxed font-light">
              Every bride deserves pieces that honour heritage while feeling effortlessly modern.
              From custom stone color matching with your bridal jora to detailed video walkthroughs
              straight from our Karachi studio — our stylists guide you personally.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full gold-shimmer-bg text-[#14110f] text-xs font-semibold uppercase tracking-[0.18em] hover:brightness-105 transition-all"
              >
                Read Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={bridalConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#dfc89d]/45 text-[#dfc89d] hover:bg-[#dfc89d] hover:text-[#14110f] text-xs font-medium uppercase tracking-[0.16em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Bridal WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS / REVIEWS */}
      <section className="bg-[#f3e4df]/55 border-y border-[#e6d5cd] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9c7432] font-medium">
              Client Reviews
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#181512] mt-2">
              Loved by Brides Across Pakistan
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-7 shadow-[var(--shadow-card)] flex flex-col"
              >
                <div className="flex gap-1 text-[#c9a86a] mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#c9a86a]" />
                  ))}
                </div>
                <p className="font-serif text-xl italic leading-relaxed text-[#292521] flex-1">
                  “{item.quote}”
                </p>
                <footer className="mt-6 pt-4 border-t border-[#efe7db]">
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

      {/* INSTAGRAM LOOKBOOK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="text-center max-w-lg mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-[#9c7432] text-xs uppercase tracking-[0.24em] font-medium mb-2">
            <InstagramIcon className="w-4 h-4" />
            {STORE_CONFIG.instagramHandle}
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#181512]">
            On the Gram
          </h2>
          <p className="text-sm text-[#6e655d] mt-2">
            Daily bridal styling reels, restock alerts, and real client moments from Karachi to
            Islamabad.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {INSTAGRAM_GALLERY.map((item, idx) => (
            <a
              key={idx}
              href={STORE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[#efe8dc] border border-[#e6ddd0]"
            >
              <img
                src={item.image}
                alt={item.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#181512]/0 group-hover:bg-[#181512]/55 transition-colors flex flex-col items-center justify-center p-3 text-center">
                <InstagramIcon className="w-5 h-5 text-[#dfc89d] opacity-0 group-hover:opacity-100 transition-opacity mb-1.5" />
                <span className="text-[11px] text-[#fffdf9] opacity-0 group-hover:opacity-100 transition-opacity leading-snug">
                  {item.caption}
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href={STORE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#181512] text-[#181512] hover:bg-[#181512] hover:text-[#dfc89d] text-xs font-medium uppercase tracking-[0.2em] transition-colors"
          >
            Follow {STORE_CONFIG.instagramHandle}
          </a>
        </div>
      </section>

      {/* CONTACT / WHATSAPP CONCIERGE STRIP */}
      <section className="bg-[#f4eee4]/80 border-t border-[#e6ddd0] py-14 sm:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#9c7432] font-medium">
            Need Help Choosing?
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#181512] mt-2">
            Contact Our Karachi Studio
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5c534a] max-w-xl mx-auto">
            Message us on WhatsApp for live video previews, outfit matching, bridal bookings, or
            order tracking anywhere in Pakistan.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#4a433d]">
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4 text-[#9c7432]" />
              {STORE_CONFIG.displayPhone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#9c7432]" />
              {STORE_CONFIG.studioAddress}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#9c7432]" />
              {STORE_CONFIG.hours}
            </span>
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={bridalConsultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1fa855] hover:bg-[#199148] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors shadow-sm"
            >
              <MessageCircle className="w-4.5 h-4.5" />
              WhatsApp {STORE_CONFIG.displayPhone}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#181512] text-[#181512] hover:bg-[#181512] hover:text-[#dfc89d] text-xs font-medium uppercase tracking-[0.2em] transition-colors"
            >
              Contact Page
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
