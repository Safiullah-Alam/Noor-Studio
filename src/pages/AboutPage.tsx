import { ArrowRight, Award, Gem, HeartHandshake, MessageCircle, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '../components/BrandLogo'
import { STORE_CONFIG } from '../lib/config'
import { getWhatsAppUrl } from '../lib/format'

export function AboutPage() {
  const consultUrl = getWhatsAppUrl(
    `Assalam-o-Alaikum ${STORE_CONFIG.name}! ✨ I'd love to learn more about your bridal jewellery collection.`
  )

  return (
    <div className="bg-[#faf7f2]">
      {/* Hero */}
      <section className="bg-[#181512] text-[#faf7f2] border-b border-[#c9a86a]/25">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <BrandLogo variant="full" className="mb-6" />
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#c9a86a] font-medium">
            Our Story • Karachi, Pakistan
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium mt-3 leading-tight">
            Where South Asian Heritage Meets{' '}
            <span className="italic gold-gradient-text font-normal">Modern Grace</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#cfc4b4] max-w-2xl mx-auto font-light leading-relaxed">
            Founded in Karachi, The Noor Studio celebrates the timeless radiance — the{' '}
            <em>noor</em> — of South Asian craftsmanship through thoughtfully curated bridal and
            fine festive jewellery.
          </p>
        </div>
      </section>

      {/* Split Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-3xl overflow-hidden border border-[#e6ddd0] shadow-[var(--shadow-luxury)] aspect-[4/5] bg-[#f2ece1]">
            <img
              src="/images/editorial-atelier.png"
              alt="The Noor Studio craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9c7432] font-medium">
              The Craft Behind the Glow
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#181512] leading-tight">
              Curated for Moments You Will Treasure Forever
            </h2>
            <p className="text-sm sm:text-base text-[#4a433d] leading-relaxed">
              Every piece at The Noor Studio is selected and finished with obsessive attention to
              detail — from the antique warmth of our gold tones to the balance and weight of our
              bridal chokers and jhumkas. Whether you are walking into your Nikah, dancing at a
              mehndi, or dressing for an intimate Eid soirée, our jewellery is made to feel as
              comfortable as it is unforgettable.
            </p>
            <p className="text-sm sm:text-base text-[#4a433d] leading-relaxed">
              Operating from our studio in Clifton, Karachi, we proudly ship nationwide across
              Pakistan — including Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, and Peshawar
              — with trusted Cash on Delivery and personalised WhatsApp styling support.
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#181512] hover:bg-[#9c7432] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={consultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#1fa855] text-[#14783c] hover:bg-[#1fa855] hover:text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat With Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-[#f4eee4]/80 border-y border-[#e6ddd0] py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9c7432] font-medium">
              Our Promise
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#181512] mt-2">
              The Noor Standard
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Gem,
                title: 'Hand-Inspected Finish',
                desc: 'Each necklace, bangle, and earring is inspected under studio lighting for stone setting, clasp strength, and luminous polish before leaving Karachi.',
              },
              {
                icon: Award,
                title: 'Heirloom Packaging',
                desc: 'Every order arrives nestled in signature protective boxes with soft lining — thoughtfully prepared for bridal trousseau gifting and long-term storage.',
              },
              {
                icon: HeartHandshake,
                title: 'Personal Bridal Care',
                desc: 'Unsure which shade matches your lehenga or gharara? Our WhatsApp team gladly shares natural-light videos and pairing advice.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-7 shadow-[var(--shadow-card)]"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#f3e4df] flex items-center justify-center mb-5">
                  <Icon className="w-5.5 h-5.5 text-[#9c7432]" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#181512]">{title}</h3>
                <p className="text-sm text-[#5c534a] mt-2.5 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Care Guide */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 text-center">
        <Sparkles className="w-7 h-7 text-[#c9a86a] mx-auto mb-3" />
        <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#181512]">
          Jewellery Care Rituals
        </h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          {[
            'Apply perfumes, hairsprays, and lotions before wearing your jewellery.',
            'Wipe gently with a soft dry microfibre cloth after each wear.',
            'Store bridal pieces separately in airtight pouches inside your Noor box.',
            'Avoid direct exposure to water, humidity, and extreme heat.',
          ].map((tip, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-[#fffdf9] border border-[#e6ddd0] flex items-start gap-3 text-sm text-[#4a433d]"
            >
              <span className="font-serif text-lg font-semibold text-[#9c7432]">0{i + 1}</span>
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
