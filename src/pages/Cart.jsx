import { useContext } from 'react'
import { UserContext } from '../context/UserContext'

const Cart = () => {
  const { token } = useContext(UserContext)

  return (
    <div>
      <h2>Carrito</h2>
      <button disabled={!token}>Pagar</button>
    </div>
  )
}

export default Cart
