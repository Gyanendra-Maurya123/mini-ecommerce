import { useEffect, useState } from 'react'
import API, { setToken } from '../api'

export default function Cart() {
  const [items, setItems] = useState([])

  useEffect(() => { fetchCart() }, [])

  async function fetchCart() {
    const token = localStorage.getItem('token')
    if (!token) return setItems([])
    setToken(token)
    const res = await API.get('/cart')
    setItems(res.data)
  }

  async function remove(id) {
    const token = localStorage.getItem('token')
    setToken(token)
    await API.delete('/cart/' + id)
    fetchCart()
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-4 text-center fw-bold">🛒 Your Shopping Cart</h3>

      {items.length === 0 && (
        <div className="alert alert-info text-center">
          Your cart is empty. Start shopping!
        </div>
      )}

      <div className="row">
        {items.map(it => (
          <div key={it.item_id} className="col-md-6 mb-3">
            <div className="card shadow-sm border-0 rounded-3">
              <div className="card-body d-flex justify-content-between align-items-center">
                
                {/* Left Section */}
                <div>
                  <h6 className="card-title mb-1">{it.title}</h6>
                  <p className="text-muted small mb-0">{it.category}</p>
                  <span className="fw-bold text-primary">
                    ${it.price} x {it.qty}
                  </span>
                </div>

                {/* Right Section */}
                <div>
                  <button
                    className="btn btn-sm btn-outline-danger rounded-pill"
                    onClick={() => remove(it.item_id)}
                  >
                    Remove
                  </button>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>

      {items.length > 0 && (
        <div className="text-end mt-4">
          <button className="btn btn-success btn-lg rounded-pill">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  )
}
