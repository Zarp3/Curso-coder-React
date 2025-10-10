import { useEffect, useState } from "react"
import { products as localProducts } from "../data/products"
import { products } from '../data/products'

function ItemListContainer() {
  const [items, setItems] = useState([])

  useEffect(() => {
    
    setItems(localProducts)
  }, [])

  return (
    <div>
      {items.length === 0 ? (
        <p>No hay productos en esta categoría.</p>
      ) : (
        items.map((p) => (
          <div key={p.id}>
            <h3>{p.title}</h3>
            <p>${p.price}</p>
            <p>{p.description}</p>
          </div>
        ))
      )}
    </div>
  )
}

export default ItemListContainer