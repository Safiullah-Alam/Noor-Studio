import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export function HeroBanner() {
  return (
    <section className="relative w-full min-h-[380px] h-[50vh] max-h-[540px] overflow-hidden bg-[#14110f] text-[#faf7f2]">
      <img
        src="/images/hero-bridal.png"
        alt="The Noor Studio — Luxury Pakistani Bridal & Fine Jewellery"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#14110f]/90 via-[#14110f]/60 to-[#14110f]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#14110f]/60 via-transparent to-transparent" />

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#c9a86a]/45 bg-[#181512]/55 backdrop-blur-sm mb-4">
            <Sparkles className="w-3 h-3 text-[#dfc89d]" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#dfc89d] font-medium">
              Bridal &amp; Fine Jewellery • COD Across Pakistan
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.08] tracking-[0.01em] text-[#fffdf9]">
            Timeless Glow for Every{' '}
            <span className="italic gold-gradient-text font-normal">Occasion</span>
          </h1>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#e3dace] leading-relaxed font-light max-w-md">
            Handcrafted bridal sets, necklaces, jhumkas, and bangles — thoughtfully curated in
            Karachi for effortless elegance.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <Link
              to="/shop?collection=bridal"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full gold-shimmer-bg text-[#14110f] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] hover:brightness-105 transition-all shadow-lg"
            >
              Shop Bridal
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-[#dfc89d]/65 bg-[#14110f]/45 backdrop-blur-sm text-[#faf7f2] text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] hover:bg-[#dfc89d] hover:text-[#14110f] transition-colors"
            >
              Shop All
            </Link>
            <a
              href="#collections"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#dfc89d] hover:text-[#fffdf9] underline underline-offset-4 decoration-[#c9a86a]/60 transition-colors"
            >
              View Collections
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
