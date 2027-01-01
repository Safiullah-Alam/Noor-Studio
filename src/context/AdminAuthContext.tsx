import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const SESSION_KEY = 'noor-studio-admin-session'
const ENV_ADMIN_PASSWORD = (import.meta.env.VITE_ADMIN_PASSWORD || '').trim()

type AuthMode = 'password' | 'supabase' | null

interface AdminAuthContextValue {
  isAuthenticated: boolean
  authMode: AuthMode
  userEmail: string | null
  hasEnvPassword: boolean
  loading: boolean
  loginWithPassword: (password: string) => { success: boolean; error?: string }
  loginWithSupabase: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined)

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [authMode, setAuthMode] = useState<AuthMode>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function hydrateSession() {
      try {
        const storedMode = window.sessionStorage.getItem(SESSION_KEY)
        if (storedMode === 'password' && ENV_ADMIN_PASSWORD) {
          if (active) {
            setIsAuthenticated(true)
            setAuthMode('password')
            setUserEmail('Admin Passcode')
            setLoading(false)
          }
          return
        }

        if (isSupabaseConfigured) {
          const { data } = await supabase.auth.getSession()
          if (active && data.session?.user) {
            setIsAuthenticated(true)
            setAuthMode('supabase')
            setUserEmail(data.session.user.email ?? 'Admin')
          }
        }
      } catch {
        // Ignore session check failure
      } finally {
        if (active) setLoading(false)
      }
    }

    hydrateSession()
    return () => {
      active = false
    }
  }, [])

  const loginWithPassword = useCallback((password: string) => {
    if (!ENV_ADMIN_PASSWORD) {
      return {
        success: false,
        error:
          'Passcode login is disabled because VITE_ADMIN_PASSWORD is not set. Add it to your environment variables or sign in using Supabase Auth.',
      }
    }
    const trimmed = password.trim()
    if (!trimmed) {
      return { success: false, error: 'Please enter the admin password.' }
    }
    if (trimmed !== ENV_ADMIN_PASSWORD) {
      return { success: false, error: 'Incorrect password. Please try again.' }
    }
    window.sessionStorage.setItem(SESSION_KEY, 'password')
    setIsAuthenticated(true)
    setAuthMode('password')
    setUserEmail('Admin Passcode')
    return { success: true }
  }, [])

  const loginWithSupabase = useCallback(async (email: string, password: string) => {
    if (!isSupabaseConfigured) {
      return { success: false, error: 'Supabase is not configured in .env.' }
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    if (error || !data.user) {
      return { success: false, error: error?.message || 'Invalid credentials.' }
    }
    setIsAuthenticated(true)
    setAuthMode('supabase')
    setUserEmail(data.user.email ?? email.trim())
    return { success: true }
  }, [])

  const logout = useCallback(async () => {
    window.sessionStorage.removeItem(SESSION_KEY)
    if (authMode === 'supabase' && isSupabaseConfigured) {
      await supabase.auth.signOut().catch(() => undefined)
    }
    setIsAuthenticated(false)
    setAuthMode(null)
    setUserEmail(null)
  }, [authMode])

  return (
    <AdminAuthContext.Provider
      value={{
        isAuthenticated,
        authMode,
        userEmail,
        hasEnvPassword: Boolean(ENV_ADMIN_PASSWORD),
        loading,
        loginWithPassword,
        loginWithSupabase,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider')
  }
  return ctx
}
