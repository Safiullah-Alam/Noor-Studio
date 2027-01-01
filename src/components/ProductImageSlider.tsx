import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface ProductImageSliderProps {
  images: string[]
  productName: string
  badges?: React.ReactNode
}

/**
 * Single large sequential image slider with smooth swipe (mobile),
 * arrow navigation (desktop/mobile), keyboard support, subtle pagination dots,
 * optional compact thumbnail strip, and fullscreen zoom lightbox.
 */
export function ProductImageSlider({ images, productName, badges }: ProductImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const touchDeltaX = useRef(0)

  const total = images.length

  useEffect(() => {
    setActiveIndex(0)
  }, [images])

  useEffect(() => {
    if (total <= 1) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + total) % total)
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % total)
      } else if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [total, lightboxOpen])

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total)

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
    touchDeltaX.current = 0
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current
  }

  const handleTouchEnd = () => {
    if (touchStartX.current === null) return
    const threshold = 45
    if (touchDeltaX.current > threshold) {
      goPrev()
    } else if (touchDeltaX.current < -threshold) {
      goNext()
    }
    touchStartX.current = null
    touchDeltaX.current = 0
  }

  return (
    <div className="space-y-3.5">
      {/* Main Sequential Image Carousel */}
      <div
        className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#f2ece1] border border-[#e6ddd0] shadow-[var(--shadow-card)] group select-none"
        onTouchStart={total > 1 ? handleTouchStart : undefined}
        onTouchMove={total > 1 ? handleTouchMove : undefined}
        onTouchEnd={total > 1 ? handleTouchEnd : undefined}
      >
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {images.map((img, i) => (
            <div key={`${img}-${i}`} className="w-full h-full shrink-0">
              <img
                src={img}
                alt={`${productName} — view ${i + 1}`}
                onClick={() => setLightboxOpen(true)}
                className="w-full h-full object-cover cursor-zoom-in"
                draggable={false}
              />
            </div>
          ))}
        </div>

        {/* Top Badges */}
        {badges && <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">{badges}</div>}

        {/* Slide Counter */}
        {total > 1 && (
          <span className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-full bg-[#181512]/70 text-[#faf7f2] text-[11px] font-medium tracking-wider backdrop-blur-sm">
            {activeIndex + 1} / {total}
          </span>
        )}

        {/* Zoom Button */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute bottom-4 right-4 z-10 p-2.5 rounded-full bg-[#181512]/70 text-[#faf7f2] hover:bg-[#9c7432] transition-colors backdrop-blur-sm"
          aria-label="Zoom image"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        {/* Left/Right Arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#fffdf9]/90 hover:bg-[#fffdf9] text-[#181512] flex items-center justify-center shadow-md transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#fffdf9]/90 hover:bg-[#fffdf9] text-[#181512] flex items-center justify-center shadow-md transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#181512]/45 backdrop-blur-sm">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === activeIndex ? 'w-5 bg-[#dfc89d]' : 'w-1.5 bg-white/60 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Compact Thumbnail Strip */}
      {total > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1 subtle-scrollbar">
          {images.map((img, i) => (
            <button
              key={`thumb-${img}-${i}`}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Select image ${i + 1}`}
              className={`w-16 h-20 sm:w-18 sm:h-22 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                i === activeIndex
                  ? 'border-[#9c7432] ring-2 ring-[#c9a86a]/25'
                  : 'border-[#e6ddd0] opacity-70 hover:opacity-100'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[70] bg-[#14110f]/95 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Close zoom view"
          >
            <X className="w-6 h-6" />
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  goPrev()
                }}
                className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 text-white flex items-center justify-center"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  goNext()
                }}
                className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 text-white flex items-center justify-center"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <img
            src={images[activeIndex]}
            alt={productName}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
          />

          {total > 1 && (
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white/12 text-white text-xs tracking-wider">
              {activeIndex + 1} / {total}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
