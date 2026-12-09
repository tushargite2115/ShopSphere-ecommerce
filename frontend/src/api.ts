import type { Product } from './types'

export async function getProducts(): Promise<Product[]> {
  const response = await fetch('/api/products')
  if (!response.ok) throw new Error('Could not load products')
  return response.json()
}

export async function placeOrder(payload: {
  customerName: string
  customerEmail: string
  shippingAddress: string
  items: { productId: number; quantity: number }[]
}) {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'Order could not be placed')
  return data as { orderId: number; total: number; status: string; createdAt: string }
}
