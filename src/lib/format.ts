import type { Order, OrderItem, Product } from '../types'
import { ORDER_STATUSES, STORE_CONFIG } from './config'

export function formatPKR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0
  return `${STORE_CONFIG.currencySymbol} ${safe.toLocaleString('en-PK')}`
}

export function calculateDiscount(price: number, originalPrice: number | null | undefined): number {
  if (!originalPrice || originalPrice <= price || originalPrice <= 0) return 0
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

export function getEffectiveDiscount(product: Pick<Product, 'price' | 'original_price' | 'discount'>): number {
  if (product.discount && product.discount > 0) return Math.round(product.discount)
  return calculateDiscount(product.price, product.original_price)
}

export function isBridalCategory(category: string): boolean {
  const normalized = category.toLowerCase()
  return (
    normalized.includes('bridal') ||
    normalized.includes('nikah') ||
    normalized.includes('nikkah') ||
    normalized.includes('barat') ||
    normalized.includes('walima') ||
    normalized.includes('mehndi')
  )
}

export function getProductImage(images: string[] | null | undefined, index = 0): string {
  if (images && images.length > 0 && images[index]) {
    return images[index]
  }
  if (images && images.length > 0 && images[0]) {
    return images[0]
  }
  return '/images/cat-bridal.png'
}

export function getWhatsAppUrl(message: string): string {
  const cleanNumber = STORE_CONFIG.whatsappNumber.replace(/[^\d]/g, '')
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
}

export function getProductWhatsAppUrl(product: Product, quantity = 1): string {
  const productUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/product/${product.id}` : ''
  const total = product.price * quantity
  const lines = [
    `Assalam-o-Alaikum ${STORE_CONFIG.name}! ✨`,
    `I would like to order:`,
    `• Product: ${product.name}`,
    `• Price: ${formatPKR(product.price)}`,
    quantity > 1 ? `• Quantity: ${quantity} (Total: ${formatPKR(total)})` : null,
    product.is_cod_available ? `• Payment: COD / Bank Transfer` : null,
    productUrl ? `• Link: ${productUrl}` : null,
    `Please confirm availability and delivery timeline.`,
  ].filter(Boolean)

  return getWhatsAppUrl(lines.join('\n'))
}

export function getCartWhatsAppUrl(items: { product: Product; quantity: number }[], total: number): string {
  const itemLines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.name} × ${item.quantity} — ${formatPKR(item.product.price * item.quantity)}`
  )
  const message = [
    `Assalam-o-Alaikum ${STORE_CONFIG.name}! ✨`,
    `I would like to place an order for:`,
    ...itemLines,
    ``,
    `Estimated Total: ${formatPKR(total)}`,
    `Please share delivery confirmation details.`,
  ].join('\n')

  return getWhatsAppUrl(message)
}

export function getOrderWhatsAppUrl(order: Order): string {
  const itemsList = (order.items || []).map(
    (item: OrderItem, i: number) => `${i + 1}. ${item.name} × ${item.quantity} (${formatPKR(item.price * item.quantity)})`
  )
  const shortRef = order.id.slice(0, 8).toUpperCase()
  const message = [
    `Assalam-o-Alaikum ${STORE_CONFIG.name}! ✨`,
    `I have placed an order on your website.`,
    `Order Ref: #NS-${shortRef}`,
    `Name: ${order.customer_name}`,
    `City: ${order.city}`,
    `Payment Method: ${order.payment_method}`,
    `Items:`,
    ...itemsList,
    `Total: ${formatPKR(order.total)}`,
    order.payment_method !== 'COD' ? `I will share my payment receipt here shortly.` : `Please confirm my Cash on Delivery order.`,
  ].join('\n')

  return getWhatsAppUrl(message)
}

export function getOrderStatusMeta(status: string) {
  return (
    ORDER_STATUSES.find((s) => s.value === status.toLowerCase()) || {
      value: status,
      label: status.charAt(0).toUpperCase() + status.slice(1),
      color: 'bg-stone-100 text-stone-700 border-stone-200',
    }
  )
}

export function formatShortDate(dateString: string): string {
  try {
    return new Intl.DateTimeFormat('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(dateString))
  } catch {
    return dateString
  }
}

export function shortOrderRef(id: string): string {
  return `#NS-${id.slice(0, 8).toUpperCase()}`
}

export function sanitizeFileName(name: string): string {
  const ext = name.includes('.') ? name.split('.').pop()?.toLowerCase() || 'jpg' : 'jpg'
  const base = name
    .replace(/\.[^/.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
  return `${base || 'jewellery'}.${ext}`
}
