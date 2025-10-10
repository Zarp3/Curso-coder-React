
import React from 'react'
import { useCart } from '../contexts/CartContext'

export default function CartItem({ item }) {
  const { removeItem } = useCart()
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} />
      <div>
        <h4>{item.title}</h4>
        <p>{item.qty} x ${item.price} = ${item.qty * item.price}</p>
      </div>
      <button onClick={() => removeItem(item.id)}>Eliminar</button>
    </div>
  )
}
