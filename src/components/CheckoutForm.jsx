
import React, { useState } from 'react'
import { useCart } from '../contexts/CartContext'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'
import { useNavigate } from 'react-router-dom'

const order = {
  buyer: { name, email, phone },
  items: cartItems,
  total: getTotalPrice(),
}
const orderId = await createOrder(order)

export default function CheckoutForm() {
  const { cartItems, getTotalPrice, clear } = useCart()
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      const order = {
        buyer: form,
        items: cartItems,
        total: getTotalPrice(),
        createdAt: serverTimestamp(),
      }
      const colRef = collection(db, 'orders')
      const docRef = await addDoc(colRef, order)
      setOrderId(docRef.id)
      clear()
    } catch (err) {
      console.error(err)
      alert('Error creando la orden')
    } finally {
      setLoading(false)
    }
  }

  if (orderId) return (
    <div>
      <h2>Compra confirmada</h2>
      <p>ID de la orden: <strong>{orderId}</strong></p>
      <button onClick={() => navigate('/')}>Volver al inicio</button>
    </div>
  )


  return (
    <form onSubmit={handleSubmit} className="checkout">
      <h2>Checkout</h2>
      <input placeholder="Nombre" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
      <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
      <input placeholder="Teléfono" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
      <button type="submit" disabled={loading}>Confirmar compra</button>
    </form>
  )
}
