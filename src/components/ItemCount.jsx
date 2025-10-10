import React from 'react'

export default function ItemCount({ stock = 1, initial = 1, onAdd }) {
  const [qty, setQty] = React.useState(Math.min(initial, stock))

  function inc() {
    setQty(q => Math.min(q + 1, stock))
  }
  function dec() {
    setQty(q => Math.max(q - 1, 1))
  }
  function add() {
    onAdd(qty)
  }

  return (
    <div className="item-count">
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button onClick={dec} disabled={qty <= 1}>-</button>
        <span>{qty}</span>
        <button onClick={inc} disabled={qty >= stock}>+</button>
      </div>
      <div style={{ marginTop: 8 }}>
        <button onClick={add} disabled={stock <= 0}>
          {stock > 0 ? 'Agregar al carrito' : 'Sin stock'}
        </button>
      </div>
    </div>
  )
}