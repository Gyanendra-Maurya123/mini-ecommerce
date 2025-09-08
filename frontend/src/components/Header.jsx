import { Link, useNavigate } from 'react-router-dom'

export default function Header() {
  const token = localStorage.getItem('token')
  const nav = useNavigate()

  function logout() {
    localStorage.removeItem('token')
    nav('/')   // safer than window.location.reload
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3 mb-4 shadow-sm">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          🛒 MiniShop
        </Link>

        <div className="d-flex align-items-center">
          <Link className="nav-link text-white me-3" to="/">Shop</Link>
          <Link className="nav-link text-white me-3" to="/cart">Cart</Link>

          {token ? (
            <button
              className="btn btn-sm btn-outline-light"
              onClick={logout}
            >
              Logout
            </button>
          ) : (
            <Link className="btn btn-sm btn-light" to="/login">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
