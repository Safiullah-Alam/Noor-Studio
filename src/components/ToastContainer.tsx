import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'
import { useToast } from '../context/ToastContext'

export function ToastContainer() {
  const { toasts, dismissToast } = useToast()

  if (toasts.length === 0) return null

  return (
    <div
      aria-live="polite"
      className="fixed top-20 right-4 z-[80] flex flex-col gap-2.5 w-[calc(100vw-2rem)] max-w-sm pointer-events-none"
    >
      {toasts.map((toast) => {
        const icon =
          toast.type === 'success' ? (
            <CheckCircle2 className="w-4.5 h-4.5 text-[#9c7432] shrink-0" />
          ) : toast.type === 'error' ? (
            <AlertCircle className="w-4.5 h-4.5 text-rose-600 shrink-0" />
          ) : (
            <Info className="w-4.5 h-4.5 text-[#6e655d] shrink-0" />
          )

        const borderColor =
          toast.type === 'error'
            ? 'border-rose-200 bg-white'
            : toast.type === 'info'
              ? 'border-[#e6ddd0] bg-[#fffdf9]'
              : 'border-[#c9a86a]/60 bg-[#fffdf9]'

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 px-4 py-3.5 rounded-xl border shadow-[0_14px_34px_-14px_rgba(24,21,18,0.22)] text-sm text-[#1c1917] animate-fade-in-up ${borderColor}`}
          >
            <div className="mt-0.5">{icon}</div>
            <p className="flex-1 leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-[#8a8076] hover:text-[#1c1917] transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
