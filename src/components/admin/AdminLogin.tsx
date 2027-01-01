import { AlertCircle, ArrowLeft, Eye, EyeOff, KeyRound, Loader2, Lock, Mail } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAdminAuth } from '../../context/AdminAuthContext'
import { BrandLogo } from '../BrandLogo'

export function AdminLogin() {
  const { loginWithPassword, loginWithSupabase, hasEnvPassword } = useAdminAuth()

  const [mode, setMode] = useState<'password' | 'supabase'>(
    hasEnvPassword ? 'password' : 'supabase'
  )
  const [passcode, setPasscode] = useState('')
  const [email, setEmail] = useState('')
  const [supaPassword, setSupaPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const res = loginWithPassword(passcode)
    if (!res.success) {
      setError(res.error || 'Authentication failed.')
    }
  }

  const handleSupabaseSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const res = await loginWithSupabase(email, supaPassword)
    setLoading(false)
    if (!res.success) {
      setError(res.error || 'Unable to sign in.')
    }
  }

  return (
    <div className="min-h-screen bg-[#14110f] flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,168,106,0.16),transparent_55%)]" />

      <div className="relative w-full max-w-md bg-[#faf7f2] rounded-3xl border border-[#c9a86a]/40 shadow-2xl overflow-hidden">
        <div className="bg-[#181512] text-center px-8 pt-8 pb-7 border-b border-[#c9a86a]/25">
          <BrandLogo variant="full" className="mb-4" />
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#c9a86a] font-medium">
            Studio Management Portal
          </p>
          <h1 className="font-serif text-3xl text-[#fffdf9] mt-1">Admin Sign In</h1>
        </div>

        <div className="p-7 sm:p-8 space-y-5">
          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#efe8dc]">
            <button
              type="button"
              onClick={() => {
                setMode('password')
                setError(null)
              }}
              className={`py-2 rounded-lg text-xs font-medium transition-all ${
                mode === 'password'
                  ? 'bg-[#181512] text-[#dfc89d] shadow-xs'
                  : 'text-[#5c534a] hover:text-[#181512]'
              }`}
            >
              Passcode
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('supabase')
                setError(null)
              }}
              className={`py-2 rounded-lg text-xs font-medium transition-all ${
                mode === 'supabase'
                  ? 'bg-[#181512] text-[#dfc89d] shadow-xs'
                  : 'text-[#5c534a] hover:text-[#181512]'
              }`}
            >
              Supabase Auth
            </button>
          </div>

          {mode === 'password' ? (
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              {!hasEnvPassword && (
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                  <span>
                    Passcode sign-in requires <code className="font-semibold">VITE_ADMIN_PASSWORD</code>{' '}
                    to be configured in your environment variables. Use the{' '}
                    <strong>Supabase Auth</strong> tab or set the variable and redeploy.
                  </span>
                </div>
              )}

              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                  Admin Password
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-[#9c7432] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter admin password"
                    disabled={!hasEnvPassword}
                    className="w-full pl-10 pr-10 py-3 rounded-xl bg-white border border-[#dfd5c7] text-sm text-[#181512] focus:outline-none focus:border-[#9c7432] disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a8076] hover:text-[#181512]"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={!hasEnvPassword}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#181512] hover:bg-[#9c7432] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Lock className="w-4 h-4" />
                Enter Admin Panel
              </button>
            </form>
          ) : (
            <form onSubmit={handleSupabaseSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#9c7432] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@thenoorstudio.pk"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#dfd5c7] text-sm text-[#181512] focus:outline-none focus:border-[#9c7432]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#5c534a] font-medium mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-[#9c7432] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    autoComplete="current-password"
                    value={supaPassword}
                    onChange={(e) => setSupaPassword(e.target.value)}
                    placeholder="Supabase Auth password"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#dfd5c7] text-sm text-[#181512] focus:outline-none focus:border-[#9c7432]"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#181512] hover:bg-[#9c7432] text-[#faf7f2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors disabled:opacity-55"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                Sign In With Supabase
              </button>
            </form>
          )}

          <div className="pt-3 border-t border-[#e6ddd0] text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#6e655d] hover:text-[#9c7432] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Storefront
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
