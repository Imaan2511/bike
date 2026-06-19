"use client"

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { PRODUCTS, type Product } from "@/lib/products"

type CartItem = { id: string; qty: number }

type StoreState = {
  cart: CartItem[]
  favorites: string[]
  addToCart: (id: string, qty?: number) => void
  removeFromCart: (id: string) => void
  setQty: (id: string, qty: number) => void
  clearCart: () => void
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
  cartCount: number
  cartTotal: number
  cartDetailed: { product: Product; qty: number }[]
}

const StoreContext = createContext<StoreState | null>(null)

const CART_KEY = "ap_cart"
const FAV_KEY = "ap_favorites"

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const c = localStorage.getItem(CART_KEY)
      const f = localStorage.getItem(FAV_KEY)
      if (c) setCart(JSON.parse(c))
      if (f) setFavorites(JSON.parse(f))
    } catch {
      // ignore malformed storage
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart, hydrated])

  useEffect(() => {
    if (hydrated) localStorage.setItem(FAV_KEY, JSON.stringify(favorites))
  }, [favorites, hydrated])

  const addToCart = (id: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id)
      if (existing) {
        return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
      }
      return [...prev, { id, qty }]
    })
  }

  const removeFromCart = (id: string) => setCart((prev) => prev.filter((i) => i.id !== id))

  const setQty = (id: string, qty: number) =>
    setCart((prev) =>
      qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i)),
    )

  const clearCart = () => setCart([])

  const toggleFavorite = (id: string) =>
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))

  const isFavorite = (id: string) => favorites.includes(id)

  const cartDetailed = useMemo(
    () =>
      cart
        .map((item) => {
          const product = PRODUCTS.find((p) => p.id === item.id)
          return product ? { product, qty: item.qty } : null
        })
        .filter((x): x is { product: Product; qty: number } => x !== null),
    [cart],
  )

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.qty, 0), [cart])
  const cartTotal = useMemo(
    () => cartDetailed.reduce((sum, i) => sum + i.product.price * i.qty, 0),
    [cartDetailed],
  )

  const value: StoreState = {
    cart,
    favorites,
    addToCart,
    removeFromCart,
    setQty,
    clearCart,
    toggleFavorite,
    isFavorite,
    cartCount,
    cartTotal,
    cartDetailed,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error("useStore must be used within StoreProvider")
  return ctx
}
