import { Menu, Search, ShieldCheck, ShoppingBag, Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { STORE_CONFIG } from '../lib/config'
import { BrandLogo } from './BrandLogo'

interface HeaderProps {
  onOpenSearch: () => void
}

const NAV_LINKS = [
  { to: '/', label: 'Home', match: (path: string, search: string) => path === '/' && !search },
  {
    to: '/shop?collection=bridal',
    label: 'Bridal',
    match: (path: string, search: string) => path === '/shop' && search.includes('collection=bridal'),
  },
  {
    to: '/shop?collection=non-bridal',
    label: 'Non-Bridal',
    match: (path: string, search: string) =>
      path === '/shop' && search.includes('collection=non-bridal'),
  },
  {
    to: '/shop',
    label: 'Shop All',
    match: (path: string, search: string) =>
      path === '/shop' && !search.includes('collection=bridal') && !search.includes('collection=non-bridal'),
  },
  { to: '/about', label: 'About', match: (path: string) => path === '/about' },
  { to: '/contact', label: 'Contact', match: (path: string) => path === '/contact' },
]

export function Header({ onOpenSearch }: HeaderProps) {
  const { totalItems, openDrawer } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement Bar */}
      <div className="bg-[#181512] text-[#e8d9b8] text-[10px] sm:text-[11px] tracking-[0.18em] uppercase py-2 px-4 text-center">
        <span className="inline-flex items-center justify-center gap-2 flex-wrap">
          <Sparkles className="w-3 h-3 text-[#c9a86a] shrink-0" />
          <span>
            Cash on Delivery Nationwide • Free Shipping Above Rs.{' '}
            {STORE_CONFIG.freeShippingThreshold.toLocaleString('en-PK')}
          </span>
        </span>
      </div>

      {/* Main Navigation */}
      <div className="bg-[#faf7f2]/95 backdrop-blur-md border-b border-[#e6ddd0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 -ml-2 text-[#181512] hover:text-[#9c7432] transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5.5 h-5.5" />
          </button>

          {/* Brand */}
          <Link to="/" className="shrink-0" aria-label="The Noor Studio Home">
            <BrandLogo variant="header" showTagline />
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = link.match(location.pathname, location.search)
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative text-xs font-medium uppercase tracking-[0.16em] py-1 transition-colors ${
                    active ? 'text-[#9c7432]' : 'text-[#292521] hover:text-[#9c7432]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#c9a86a] rounded-full" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              className="p-2.5 rounded-full text-[#292521] hover:bg-[#f2ece1] hover:text-[#9c7432] transition-colors"
              aria-label="Search jewellery"
            >
              <Search className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
            </button>

            <Link
              to="/admin"
              className="hidden sm:inline-flex p-2.5 rounded-full text-[#6e655d] hover:bg-[#f2ece1] hover:text-[#9c7432] transition-colors"
              aria-label="Admin panel"
              title="Admin Panel"
            >
              <ShieldCheck className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              className="relative p-2.5 rounded-full text-[#181512] hover:bg-[#f2ece1] hover:text-[#9c7432] transition-colors"
              aria-label={`Shopping bag with ${totalItems} items`}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#9c7432] text-[#fffdf9] text-[10px] font-semibold flex items-center justify-center shadow-sm">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#181512]/55 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute left-0 top-0 bottom-0 w-[82vw] max-w-xs bg-[#faf7f2] shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#e6ddd0]">
              <BrandLogo variant="header" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-[#6e655d] hover:text-[#181512]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex flex-col p-5 gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-3 rounded-xl font-serif text-xl text-[#181512] hover:bg-[#f2ece1] hover:text-[#9c7432] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/cart"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3 rounded-xl font-serif text-xl text-[#181512] hover:bg-[#f2ece1] hover:text-[#9c7432] transition-colors"
              >
                Shopping Bag ({totalItems})
              </Link>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="mt-4 py-2.5 px-3 rounded-xl border border-[#e6ddd0] text-xs uppercase tracking-[0.18em] text-[#6e655d] hover:text-[#9c7432] hover:border-[#c9a86a] transition-colors inline-flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin Panel
              </Link>
            </nav>
            <div className="mt-auto p-5 bg-[#f2ece1]/70 border-t border-[#e6ddd0] text-xs text-[#6e655d] space-y-1">
              <p className="font-medium text-[#181512]">Karachi • Nationwide COD</p>
              <p>{STORE_CONFIG.displayPhone}</p>
              <p>{STORE_CONFIG.email}</p>
            </div>
          </aside>
        </div>
      )}
    </header>
  )
}
