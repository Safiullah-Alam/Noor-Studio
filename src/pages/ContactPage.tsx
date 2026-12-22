import {
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react'
import { InstagramIcon } from '../components/InstagramIcon'
import { useState } from 'react'
import { STORE_CONFIG } from '../lib/config'
import { getWhatsAppUrl } from '../lib/format'

const FAQS = [
  {
    q: 'Do you offer Cash on Delivery across Pakistan?',
    a: 'Yes! We offer Cash on Delivery in Karachi and all major cities across Pakistan including Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, and Quetta. Bank Transfer, JazzCash, and EasyPaisa are also accepted.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Karachi orders typically arrive within 1–2 working days. Nationwide orders outside Karachi are delivered within 3–5 working days via tracked courier.',
  },
  {
    q: 'Can I request a live video of a bridal set before ordering?',
    a: 'Of course! Simply click any "Order via WhatsApp" button and our Karachi studio team will share close-up daylight videos and styling advice.',
  },
  {
    q: 'Do you accept exchanges for damaged parcels?',
    a: 'Every piece is carefully inspected and securely packed before dispatch. In the rare event of transit damage, please share an unboxing video on WhatsApp within 24 hours of delivery and our team will resolve it promptly.',
  },
]

export function ContactPage() {
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [topic, setTopic] = useState('Bridal Styling & Pricing')
  const [message, setMessage] = useState('')
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = [
      `Assalam-o-Alaikum ${STORE_CONFIG.name}! ✨`,
      `Topic: ${topic}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      city.trim() ? `City: ${city.trim()}` : null,
      message.trim() ? `Message: ${message.trim()}` : `I'd love to get assistance.`,
    ]
      .filter(Boolean)
      .join('\n')
    window.open(getWhatsAppUrl(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="bg-[#faf7f2]">
      {/* Header */}
      <section className="bg-[#181512] text-[#faf7f2] border-b border-[#c9a86a]/25">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#c9a86a] font-medium">
            WhatsApp Concierge • Karachi
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium mt-2">Get in Touch</h1>
          <p className="mt-4 text-sm sm:text-base text-[#cfc4b4] max-w-xl mx-auto font-light">
            The fastest way to reach our stylists for bridal consultations, live videos, custom
            matching, or order updates is right on WhatsApp.
          </p>
          <a
            href={getWhatsAppUrl(
              `Assalam-o-Alaikum ${STORE_CONFIG.name}! ✨ I'd like to speak with your styling team.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#1fa855] hover:bg-[#199148] text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-lg transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp Now
          </a>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {[
              {
                icon: MessageCircle,
                title: 'WhatsApp Orders & Bridal Help',
                value: STORE_CONFIG.displayPhone,
                hint: 'Fastest response • Live video previews',
                href: getWhatsAppUrl(`Assalam-o-Alaikum ${STORE_CONFIG.name}!`),
              },
              {
                icon: MapPin,
                title: 'Karachi Studio',
                value: STORE_CONFIG.studioAddress,
                hint: 'Nationwide COD dispatch across Pakistan',
              },
              {
                icon: Clock,
                title: 'Studio Hours',
                value: STORE_CONFIG.hours,
                hint: 'WhatsApp messages answered daily',
              },
              {
                icon: Mail,
                title: 'Email',
                value: STORE_CONFIG.email,
                hint: 'For collaborations & bridal appointments',
                href: `mailto:${STORE_CONFIG.email}`,
              },
              {
                icon: InstagramIcon,
                title: 'Instagram',
                value: STORE_CONFIG.instagramHandle,
                hint: 'New drops & daily bridal reels',
                href: STORE_CONFIG.instagramUrl,
              },
            ].map(({ icon: Icon, title, value, hint, href }) => (
              <div
                key={title}
                className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] p-5 shadow-[var(--shadow-card)] flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#f3e4df] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#9c7432]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#9c7432] font-medium">
                    {title}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="block font-serif text-xl text-[#181512] hover:text-[#9c7432] transition-colors mt-0.5 break-words"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="font-serif text-xl text-[#181512] mt-0.5">{value}</p>
                  )}
                  <p className="text-xs text-[#6e655d] mt-0.5">{hint}</p>
                </div>
              </div>
            ))}
          </div>

          {/* WhatsApp Message Builder */}
          <div className="lg:col-span-7 bg-[#fffdf9] rounded-3xl border border-[#e6ddd0] p-6 sm:p-9 shadow-[var(--shadow-luxury)]">
            <div className="flex items-center gap-2 text-[#9c7432] text-xs uppercase tracking-[0.2em] font-medium mb-2">
              <Sparkles className="w-4 h-4" />
              Direct Studio Message
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#181512]">
              Start a WhatsApp Inquiry
            </h2>
            <p className="text-sm text-[#6e655d] mt-2">
              Fill in your details and we will open WhatsApp with your message ready to send — no
              waiting on email replies.
            </p>

            <form onSubmit={handleWhatsAppSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sana Ahmed"
                    className="w-full px-4 py-3 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                    Your City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Karachi / Lahore"
                    className="w-full px-4 py-3 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                  How can we help?
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
                >
                  <option>Bridal Styling &amp; Pricing</option>
                  <option>Request Live Product Video</option>
                  <option>Order Tracking / Status</option>
                  <option>Bulk / Family Wedding Order</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about the event date, outfit colour, or piece you are interested in..."
                  className="w-full px-4 py-3 rounded-xl bg-[#faf7f2] border border-[#dfd5c7] text-sm focus:outline-none focus:border-[#9c7432]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-[#1fa855] hover:bg-[#199148] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" />
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto mt-20">
          <div className="text-center mb-8">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9c7432] font-medium">
              Common Questions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#181512] mt-1">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.q}
                  className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left"
                  >
                    <span className="font-serif text-xl text-[#181512]">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#9c7432] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-sm text-[#5c534a] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
