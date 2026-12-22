import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="bg-[#faf7f2] min-h-[70vh] flex items-center justify-center px-4 py-20 text-center">
      <div className="max-w-md">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#9c7432] font-medium">
          Error 404
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl font-medium text-[#181512] mt-2">
          Page Not Found
        </h1>
        <p className="text-sm text-[#6e655d] mt-3 leading-relaxed">
          The page you are looking for may have moved. Return to our collection to discover timeless
          jewellery pieces.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#181512] hover:bg-[#9c7432] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
        >
          Back to Home
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  )
}
