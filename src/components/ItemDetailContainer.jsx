
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'
import ItemDetail from './ItemDetail'

export default function ItemDetailContainer() {
  const { itemId } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const docRef = doc(db, 'products', itemId)
    getDoc(docRef)
      .then(snapshot => {
        if (!snapshot.exists()) {
          setItem(null)
        } else {
          setItem({ id: snapshot.id, ...snapshot.data() })
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [itemId])

  if (loading) return <p>Loading...</p>
  if (!item) return <p>Producto no encontrado.</p>
  return <ItemDetail item={item} />
}
