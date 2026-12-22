interface BrandLogoProps {
  variant?: 'header' | 'full' | 'emblem'
  className?: string
  showTagline?: boolean
}

export function BrandLogo({
  variant = 'header',
  className = '',
  showTagline = false,
}: BrandLogoProps) {
  if (variant === 'full') {
    return (
      <div className={`inline-flex flex-col items-center ${className}`}>
        <div className="relative overflow-hidden rounded-2xl bg-[#090909] p-1 border border-[#c9a86a]/35 shadow-[0_14px_35px_-15px_rgba(0,0,0,0.6)]">
          <img
            src="/logo.jpg"
            alt="The Noor Studio logo"
            className="w-36 h-36 sm:w-40 sm:h-40 object-cover object-center scale-[1.08]"
          />
          {/* Subtle vignette to hide corner mark gracefully */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,#090909_96%)]" />
        </div>
      </div>
    )
  }

  if (variant === 'emblem') {
    return (
      <div
        className={`relative overflow-hidden rounded-full bg-[#090909] border border-[#c9a86a]/60 shadow-sm shrink-0 ${className || 'w-11 h-11'}`}
      >
        <img
          src="/logo.jpg"
          alt="The Noor Studio"
          className="w-full h-full object-cover object-[50%_38%] scale-[1.65]"
        />
      </div>
    )
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden bg-[#090909] border border-[#c9a86a]/65 shadow-sm shrink-0">
        <img
          src="/logo.jpg"
          alt="The Noor Studio"
          className="w-full h-full object-cover object-[50%_38%] scale-[1.65]"
        />
      </div>
      <div className="leading-none">
        <span className="block font-serif text-xl sm:text-[1.45rem] font-semibold tracking-[0.06em] text-[#181512] uppercase">
          The Noor Studio
        </span>
        {showTagline && (
          <span className="block mt-1 text-[9px] sm:text-[10px] tracking-[0.26em] text-[#9c7432] uppercase font-medium">
            Karachi • Bridal &amp; Fine
          </span>
        )}
      </div>
    </div>
  )
}
