export interface Product {
  id: string
  name: string
  description: string
  price: number
  original_price: number | null
  discount: number
  category: string
  images: string[]
  is_cod_available: boolean
  stock: number
  is_featured: boolean
  is_new: boolean
  created_at: string
}

export interface ProductInput {
  name: string
  description: string
  price: number
  original_price: number | null
  discount: number
  category: string
  images: string[]
  is_cod_available: boolean
  stock: number
  is_featured: boolean
  is_new: boolean
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export type PaymentMethod = 'COD' | 'Bank Transfer' | 'JazzCash' | 'EasyPaisa'

export interface OrderItem {
  product_id: string
  name: string
  price: number
  quantity: number
  image?: string
  category?: string
}

export interface Order {
  id: string
  customer_name: string
  phone: string
  address: string
  city: string
  payment_method: PaymentMethod | string
  total: number
  status: OrderStatus | string
  items: OrderItem[]
  created_at: string
}

export interface CreateOrderInput {
  customer_name: string
  phone: string
  address: string
  city: string
  payment_method: PaymentMethod
  total: number
  items: OrderItem[]
}

export interface CartItem {
  product: Product
  quantity: number
}

export type ToastType = 'success' | 'error' | 'info'

export interface ToastMessage {
  id: string
  message: string
  type: ToastType
}
