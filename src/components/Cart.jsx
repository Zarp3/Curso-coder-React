
import React from 'react'
import { useCart } from '../contexts/CartContext'
import CartItem from './CartItem'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart() {
  const { cartItems, getTotalPrice, clear } = useCart()
  const navigate = useNavigate()

  if (!cartItems.length) return <p>El carrito está vacío. <Link to="/">Ir al catálogo</Link></p>

  return (
    <div>
      {cartItems.map(it => <CartItem key={it.id} item={it} />)}
      <h3>Total: ${getTotalPrice()}</h3>
      <button onClick={() => navigate('/checkout')}>Ir a Checkout</button>
      <button onClick={clear}>Vaciar carrito</button>
    </div>
  )
}
