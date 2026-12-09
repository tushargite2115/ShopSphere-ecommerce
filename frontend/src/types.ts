export type Product = {
  id: number
  name: string
  category: string
  price: number
  description: string
  imageUrl: string
  badge?: string | null
  featured: boolean
  active: boolean
}
export type CartLine = { product: Product; quantity: number }
