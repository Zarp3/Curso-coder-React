import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import ItemList from "./ItemList"
import { collection, getDocs, query, where } from "firebase/firestore"
import { db } from "../firebase"
import { products as localProducts } from "../data/products" 

export default function ItemListContainer() {
  const { categoryId } = useParams()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)

    const colRef = collection(db, "products")
    const q = categoryId ? query(colRef, where("category", "==", categoryId)) : colRef

    getDocs(q)
      .then(snapshot => {
        if (snapshot.empty) {
          console.warn("⚠️ No se encontraron productos en Firestore. Cargando locales.")
          setItems(localProducts) 
        } else {
          const products = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          }))
          setItems(products)
        }
      })
      .catch(err => {
        console.error("Error al cargar Firestore, usando productos locales:", err)
        setItems(localProducts) 
      })
      .finally(() => setLoading(false))
  }, [categoryId])

  if (loading) return <p>Cargando productos...</p>
  if (!items.length) return <p>No hay productos en esta categoría.</p>

  return <ItemList items={items} />
}