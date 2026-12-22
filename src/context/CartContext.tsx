import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { STORE_CONFIG } from '../lib/config'
import type { CartItem, Product } from '../types'

const STORAGE_KEY = 'noor-studio-cart-v1'

interface CartContextValue {
  items: CartItem[]
  totalItems: number
  subtotal: number
  shippingFee: number
  total: number
  allCodAvailable: boolean
  isDrawerOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
  addItem: (product: Product, quantity?: number, openSideDrawer?: boolean) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | undefined>(undefined)

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is CartItem =>
        item &&
        typeof item === 'object' &&
        item.product &&
        typeof item.product.id === 'string' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage quota issues
    }
  }, [items])

  const openDrawer = useCallback(() => setIsDrawerOpen(true), [])
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), [])

  const addItem = useCallback((product: Product, quantity = 1, openSideDrawer = true) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      const maxStock = product.stock > 0 ? product.stock : 99
      if (existing) {
        const nextQty = Math.min(existing.quantity + quantity, maxStock)
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, product, quantity: nextQty } : item
        )
      }
      return [...prev, { product, quantity: Math.min(quantity, maxStock) }]
    })
    if (openSideDrawer) {
      setIsDrawerOpen(true)
    }
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId))
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.product.id !== productId))
      return
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.product.id !== productId) return item
        const maxStock = item.product.stock > 0 ? item.product.stock : 99
        return { ...item, quantity: Math.min(quantity, maxStock) }
      })
    )
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const derived = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    const shippingFee =
      subtotal === 0 || subtotal >= STORE_CONFIG.freeShippingThreshold
        ? 0
        : STORE_CONFIG.shippingFee
    const total = subtotal + shippingFee
    const allCodAvailable = items.every((item) => item.product.is_cod_available)
    return { totalItems, subtotal, shippingFee, total, allCodAvailable }
  }, [items])

  return (
    <CartContext.Provider
      value={{
        items,
        ...derived,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return ctx
}
