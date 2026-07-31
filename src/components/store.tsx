'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { CartItem } from '@/lib/types'

interface CartContextValue {
  items: CartItem[]
  count: number
  subtotal: number
  addItem: (item: Omit<CartItem, 'qty'>, qty?: number) => void
  removeItem: (key: string) => void
  setQty: (key: string, qty: number) => void
  clear: () => void
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  favorites: string[]
  toggleFavorite: (id: string) => void
  hydrated: boolean
}

const CartContext = createContext<CartContextValue | null>(null)

export const cartKey = (item: Pick<CartItem, 'product_id' | 'size' | 'color'>) =>
  `${item.product_id}::${item.size}::${item.color}`

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const cart = localStorage.getItem('dona-cart')
      const favs = localStorage.getItem('dona-favs')
      if (cart) setItems(JSON.parse(cart))
      if (favs) setFavorites(JSON.parse(favs))
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) localStorage.setItem('dona-cart', JSON.stringify(items))
  }, [items, hydrated])

  useEffect(() => {
    if (hydrated) localStorage.setItem('dona-favs', JSON.stringify(favorites))
  }, [favorites, hydrated])

  const addItem = useCallback((item: Omit<CartItem, 'qty'>, qty = 1) => {
    const key = cartKey(item)
    setItems((prev) => {
      const existing = prev.find((i) => cartKey(i) === key)
      if (existing) {
        return prev.map((i) => (cartKey(i) === key ? { ...i, qty: i.qty + qty } : i))
      }
      return [...prev, { ...item, qty }]
    })
    setIsOpen(true)
  }, [])

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => cartKey(i) !== key))
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => cartKey(i) !== key))
      return
    }
    setItems((prev) => prev.map((i) => (cartKey(i) === key ? { ...i, qty } : i)))
  }, [])

  const clear = useCallback(() => setItems([]), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }, [])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal: items.reduce((s, i) => s + i.price * i.qty, 0),
      addItem,
      removeItem,
      setQty,
      clear,
      isOpen,
      openCart,
      closeCart,
      favorites,
      toggleFavorite,
      hydrated,
    }),
    [items, isOpen, favorites, hydrated, addItem, removeItem, setQty, clear, openCart, closeCart, toggleFavorite],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart deve ser usado dentro de <CartProvider>')
  return ctx
}
