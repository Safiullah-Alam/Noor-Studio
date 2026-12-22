import { Mail, MapPin, MessageCircle, ShieldCheck, Truck } from 'lucide-react'
import { InstagramIcon } from './InstagramIcon'
import { Link } from 'react-router-dom'
import { STORE_CONFIG } from '../lib/config'
import { getWhatsAppUrl } from '../lib/format'
import { BrandLogo } from './BrandLogo'

export function Footer() {
  const year = new Date().getFullYear()
  const whatsappUrl = getWhatsAppUrl(
    `Assalam-o-Alaikum ${STORE_CONFIG.name}! ✨ I'd like to inquire about your jewellery.`
  )

  return (
    <footer className="bg-[#14110f] text-[#e7dfd3] border-t border-[#c9a86a]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo variant="full" />
            </Link>
            <p className="text-sm leading-relaxed text-[#b9ae9f] max-w-xs">
              Handcrafted Pakistani &amp; Indian bridal and fine jewellery curated in Karachi.
              Timeless kundan, polki, and antique gold artistry delivered to your doorstep across
              Pakistan.
            </p>
            <div className="flex items-center gap-3 pt-1">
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

          {/* Shop Links */}
          <div>
            <h3 className="font-serif text-xl text-[#dfc89d] tracking-wide mb-4">Collections</h3>
            <ul className="space-y-2.5 text-sm text-[#c4b9aa]">
              <li>
                <Link to="/shop" className="hover:text-[#dfc89d] transition-colors">
                  All Jewellery
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?collection=bridal"
                  className="hover:text-[#dfc89d] transition-colors"
                >
                  Bridal Edit
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Necklaces"
                  className="hover:text-[#dfc89d] transition-colors"
                >
                  Necklaces &amp; Chokers
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Earrings"
                  className="hover:text-[#dfc89d] transition-colors"
                >
                  Jhumkas &amp; Chandbalis
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Bangles"
                  className="hover:text-[#dfc89d] transition-colors"
                >
                  Bangles &amp; Kangans
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Care */}
          <div>
            <h3 className="font-serif text-xl text-[#dfc89d] tracking-wide mb-4">Client Care</h3>
            <ul className="space-y-2.5 text-sm text-[#c4b9aa]">
              <li>
                <Link to="/about" className="hover:text-[#dfc89d] transition-colors">
                  Our Story &amp; Craft
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#dfc89d] transition-colors">
                  Contact &amp; Styling Help
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#dfc89d] transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-[#dfc89d] transition-colors">
                  Payment &amp; Shipping Info
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 hover:text-[#dfc89d] transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#c9a86a]" />
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Karachi Studio */}
          <div>
            <h3 className="font-serif text-xl text-[#dfc89d] tracking-wide mb-4">
              Karachi Atelier
            </h3>
            <ul className="space-y-3 text-sm text-[#c4b9aa]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c9a86a] shrink-0 mt-0.5" />
                <span>{STORE_CONFIG.studioAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#c9a86a] shrink-0 mt-0.5" />
                <span>{STORE_CONFIG.displayPhone} (WhatsApp Concierge)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-[#c9a86a] shrink-0 mt-0.5" />
                <span>
                  COD available in Karachi &amp; nationwide across Pakistan. Bank Transfer,
                  JazzCash &amp; EasyPaisa accepted.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#2b2520] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9c9184]">
          <p>© {year} {STORE_CONFIG.name}. All rights reserved.</p>
          <p className="tracking-[0.16em] uppercase text-[#c9a86a]/85">
            Karachi • Lahore • Islamabad • Nationwide Delivery
          </p>
        </div>
      </div>
    </footer>
  )
}
