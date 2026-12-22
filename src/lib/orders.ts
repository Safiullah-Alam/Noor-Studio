import type { CreateOrderInput, Order, OrderItem, OrderStatus } from '../types'
import { supabase } from './supabase'

function normalizeOrder(raw: Record<string, unknown>): Order {
  const items = Array.isArray(raw.items) ? (raw.items as OrderItem[]) : []
  return {
    id: String(raw.id),
    customer_name: String(raw.customer_name ?? ''),
    phone: String(raw.phone ?? ''),
    address: String(raw.address ?? ''),
    city: String(raw.city ?? ''),
    payment_method: String(raw.payment_method ?? 'COD'),
    total: Number(raw.total ?? 0),
    status: String(raw.status ?? 'pending'),
    items,
    created_at: String(raw.created_at ?? new Date().toISOString()),
  }
}

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const { data, error } = await supabase
    .from('orders')
    .insert([
      {
        customer_name: input.customer_name.trim(),
        phone: input.phone.trim(),
        address: input.address.trim(),
        city: input.city.trim(),
        payment_method: input.payment_method,
        total: input.total,
        status: 'pending',
        items: input.items,
      },
    ])
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  return normalizeOrder(data as Record<string, unknown>)
}

export async function fetchOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(error.message)
  }

  return (data ?? []).map((row) => normalizeOrder(row as Record<string, unknown>))
}

export async function updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
  const { data, error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  return normalizeOrder(data as Record<string, unknown>)
}
