import React from 'react'
import ItemCount from './ItemCount'
import { useCart } from '../contexts/CartContext'

export default function ItemDetail({ item }) {
  const { addItem } = useCart()
  const [added, setAdded] = React.useState(false)

  function handleAdd(qty) {
    addItem(item, qty)
    setAdded(true)
  }

  return (
    <div>
      <h2>{item.title}</h2>
      <p>{item.description}</p>
      <p>Precio: ${item.price}</p>

      {item.image ? (
        <img src={item.image} alt={item.title} style={{ maxWidth: 300 }} />
      ) : (
        <img src="/default-product.png" alt="default" style={{ maxWidth: 300 }} />
      )}

      {!added ? (
        <ItemCount stock={item.stock} initial={1} onAdd={handleAdd} />
      ) : (
        <div>
          <p>Agregado al carrito ✅</p>
          {/* botones para ir al carrito o seguir comprando */}
          <button onClick={() => window.location.href = '/cart'}>Ir al carrito</button>
        </div>
      )}
    </div>
  )
}