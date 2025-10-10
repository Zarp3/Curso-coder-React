import { useCart } from '../contexts/CartContext'

function CartWidget() {
  const { getTotalQty } = useCart()
  const total = getTotalQty()

  return <div>🛒 {total}</div>
}

export default CartWidget