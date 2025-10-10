
import React, { createContext, useContext, useState } from 'react'

export const CartContext = createContext()

export function useCart() {
  return useContext(CartContext)
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])

  function addItem(item, qty) {
    setCartItems(prev => {
      const exists = prev.find(p => p.id === item.id)
      if (exists) {
        return prev.map(p =>
          p.id === item.id
            ? { ...p, qty: Math.min(p.qty + qty, p.stock ?? Infinity) }
            : p
        )
      } else {
        return [...prev, { ...item, qty: Math.min(qty, item.stock ?? qty) }]
      }
    })
  }

  function removeItem(id) {
    setCartItems(prev => prev.filter(item => item.id !== id))
  }

  function clear() {
    setCartItems([])
  }

  function getTotalQty() {
    return cartItems.reduce((sum, item) => sum + (item.qty || 0), 0)
  }

  function getTotalPrice() {
    return cartItems.reduce(
      (sum, item) => sum + (item.qty || 0) * (item.price || 0),
      0
    )
  }

  const value = { cartItems, addItem, removeItem, clear, getTotalQty, getTotalPrice }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}