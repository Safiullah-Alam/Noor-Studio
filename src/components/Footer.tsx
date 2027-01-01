import { ChevronDown, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { STORE_CONFIG } from '../lib/config'
import { getWhatsAppUrl } from '../lib/format'
import { BrandLogo } from './BrandLogo'
import { InstagramIcon } from './InstagramIcon'

const FOOTER_FAQS = [
  {
    q: 'Do you offer Cash on Delivery across Pakistan?',
    a: 'Yes — COD is available in Karachi (1–2 days) and nationwide (3–5 days). Bank Transfer, JazzCash, and EasyPaisa are also accepted.',
  },
  {
    q: 'Can I see a live video before ordering?',
    a: 'Yes! Tap any "Order via WhatsApp" button and our team will share close-up daylight videos.',
  },
  {
    q: 'What is your exchange policy?',
    a: 'If a parcel arrives damaged, send an unboxing video on WhatsApp within 24 hours and we will replace it promptly.',
  },
]

export function Footer() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const year = new Date().getFullYear()
  const whatsappUrl = getWhatsAppUrl(
    `Assalam-o-Alaikum ${STORE_CONFIG.name}! ✨ I'd like to inquire about your jewellery.`
  )

  return (
    <footer className="bg-[#14110f] text-[#e7dfd3] border-t border-[#c9a86a]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-3 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo variant="full" />
            </Link>
            <p className="text-sm leading-relaxed text-[#b9ae9f] max-w-xs">
              Handcrafted Pakistani &amp; Indian bridal and fine jewellery curated in Karachi with
              Cash on Delivery across Pakistan.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#c9a86a]/35 flex items-center justify-center text-[#dfc89d] hover:bg-[#c9a86a] hover:text-[#14110f] transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#c9a86a]/35 flex items-center justify-center text-[#dfc89d] hover:bg-[#1fa855] hover:border-[#1fa855] hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${STORE_CONFIG.email}`}
                className="w-9 h-9 rounded-full border border-[#c9a86a]/35 flex items-center justify-center text-[#dfc89d] hover:bg-[#c9a86a] hover:text-[#14110f] transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-xl text-[#dfc89d] tracking-wide mb-4">Collections</h3>
            <ul className="space-y-2.5 text-sm text-[#c4b9aa]">
              <li>
                <Link to="/shop?collection=bridal" className="hover:text-[#dfc89d] transition-colors">
                  Bridal Sets
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Necklaces"
                  className="hover:text-[#dfc89d] transition-colors"
                >
                  Necklaces
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Earrings"
                  className="hover:text-[#dfc89d] transition-colors"
                >
                  Earrings
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Bangles"
                  className="hover:text-[#dfc89d] transition-colors"
                >
                  Bangles
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-[#dfc89d] transition-colors">
                  Shop All
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Client Care */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-xl text-[#dfc89d] tracking-wide mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-[#c4b9aa]">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#c9a86a] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${STORE_CONFIG.email}`}
                  className="hover:text-[#dfc89d] transition-colors break-all"
                >
                  {STORE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#c9a86a] shrink-0 mt-0.5" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#dfc89d] transition-colors"
                >
                  {STORE_CONFIG.displayPhone} (WhatsApp)
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c9a86a] shrink-0 mt-0.5" />
                <span>{STORE_CONFIG.studioAddress}</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-5 pt-4 border-t border-[#2b2520] text-xs text-[#b5a998]">
              <Link to="/about" className="hover:text-[#dfc89d]">
                About Us
              </Link>
              <Link to="/contact" className="hover:text-[#dfc89d]">
                Contact Page
              </Link>
              <Link to="/checkout" className="hover:text-[#dfc89d]">
                Shipping Info
              </Link>
              <Link
                to="/admin"
                className="inline-flex items-center gap-1 hover:text-[#dfc89d]"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#c9a86a]" />
                Admin
              </Link>
            </div>
          </div>

          {/* FAQs */}
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl text-[#dfc89d] tracking-wide">FAQs</h3>
              <Link
                to="/contact"
                className="text-[11px] uppercase tracking-[0.16em] text-[#b9ae9f] hover:text-[#dfc89d]"
              >
                View All
              </Link>
            </div>
            <div className="divide-y divide-[#2b2520] border-y border-[#2b2520]">
              {FOOTER_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 py-3 text-left text-sm text-[#e7dfd3] hover:text-[#dfc89d] transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#c9a86a] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-3 text-xs leading-relaxed text-[#b9ae9f]">{faq.a}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#2b2520] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9c9184]">
          <p>© {year} {STORE_CONFIG.name}. All rights reserved.</p>
          <p className="tracking-[0.16em] uppercase text-[#c9a86a]/80">
            Karachi • Lahore • Islamabad • Nationwide COD
          </p>
        </div>
      </div>
    </footer>
  )
}
