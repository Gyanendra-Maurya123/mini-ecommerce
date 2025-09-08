export default function ItemCard({ item, onAdd }) {
  return (
    <div className="card h-100 shadow-sm">
      {/* Logo or product image */}
      <img
        src={item.image || "/logo.png"}   // fallback to logo.png if no item image
        alt={item.title}
        className="card-img-top p-3"
        style={{ height: "150px", objectFit: "contain" }}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{item.title}</h5>
        <p className="text-muted">{item.category}</p>

        <div className="mt-auto d-flex justify-content-between align-items-center">
          <strong>${item.price}</strong>
          <button className="btn btn-sm btn-primary" onClick={onAdd}>
            Add
          </button>
        </div>
      </div>
    </div>
  )
}
