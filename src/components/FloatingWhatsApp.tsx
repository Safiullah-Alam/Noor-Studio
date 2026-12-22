import { MessageCircle } from 'lucide-react'
import { STORE_CONFIG } from '../lib/config'
import { getWhatsAppUrl } from '../lib/format'

export function FloatingWhatsApp() {
  const url = getWhatsAppUrl(
    `Assalam-o-Alaikum ${STORE_CONFIG.name}! ✨ I'm browsing your jewellery collection and would love assistance.`
  )

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#1fa855] text-white pl-4 pr-5 py-3 shadow-lg whatsapp-pulse hover:bg-[#199148] transition-all duration-300"
    >
      <MessageCircle className="w-5 h-5 fill-white/15 shrink-0" />
      <span className="text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap">
        Order on WhatsApp
      </span>
    </a>
  )
}
