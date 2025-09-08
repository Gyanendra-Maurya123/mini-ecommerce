import { useEffect, useState } from 'react'
import API, { setToken } from '../api'
import ItemCard from '../components/ItemCard'

export default function Listing() {
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => { fetchItems() }, [])

  async function fetchItems() {
    const res = await API.get('/items')
    setItems(res.data)
  }

  async function addToCart(id) {
    const token = localStorage.getItem('token')
    if (!token) return alert('Please login')
    setToken(token)
    await API.post('/cart', { item_id: id, qty: 1 })
    alert('Added to cart')
  }

  const filtered = items.filter(
    it =>
      (!category || it.category === category) &&
      (!q || it.title.toLowerCase().includes(q.toLowerCase()))
  )

  return (
    <div className="container mt-4">
      <h2 className="fw-bold mb-4 text-center">🛍️ Browse Products</h2>

      {/* Filters Section */}
      <div className="d-flex justify-content-center gap-3 mb-4">
        <input
          placeholder="Search products..."
          className="form-control w-50 shadow-sm"
          value={q}
          onChange={e => setQ(e.target.value)}
        />
        <select
          className="form-select w-25 shadow-sm"
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="clothing">Clothing</option>
          <option value="footwear">Footwear</option>
          <option value="home">Home</option>
          <option value="sports">Sports</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="row">
        {filtered.length === 0 && (
          <div className="col-12 text-center">
            <div className="alert alert-warning">No products found</div>
          </div>
        )}
        {filtered.map(it => (
          <div className="col-sm-6 col-md-4 col-lg-3 mb-4" key={it.id}>
            <ItemCard item={it} onAdd={() => addToCart(it.id)} />
          </div>
        ))}
      </div>
    </div>
  )
}
