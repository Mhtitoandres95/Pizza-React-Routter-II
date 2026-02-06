import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { UserContext } from '../context/UserContext'

const Navbar = () => {
  const { token, logout } = useContext(UserContext)

  return (
    <nav>
      <Link to="/">Home</Link> | <Link to="/cart">Total</Link> |
      {token ? (
        <>
          <Link to="/profile"> Profile</Link> |
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login"> Login</Link> |
          <Link to="/register"> Register</Link>
        </>
      )}
    </nav>
  )
}

export default Navbar
