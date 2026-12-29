import type { Product } from '../types/product'
import './ProductCard.css'

interface ProductCardProps {
  product: Product
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value)

const ProductCard = ({ product }: ProductCardProps) => {
  const { id, name, price, stock } = product

  const status =
    stock === 0
      ? {
          label: 'Out of Stock',
          className: 'out-of-stock',
          note: 'Restock needed before accepting new orders.',
        }
      : stock <= 5
        ? {
            label: 'Low Stock',
            className: 'low-stock',
            note: 'Running low — consider reordering soon.',
          }
        : {
            label: 'In Stock',
            className: 'in-stock',
            note: '',
          }

  const unitLabel = stock === 1 ? 'unit' : 'units'

  return (
    <article className="product-card">
      <header className="product-card-header">
        <div className="product-card-meta">
          <span className="product-id">ID #{id}</span>
          <span className={`stock-badge ${status.className}`}>
            {status.label}
          </span>
        </div>
        <h3 className="product-name">{name}</h3>
      </header>

      <dl className="product-details">
        <div className="product-detail-group">
          <dt>Price</dt>
          <dd className="product-price">{formatPrice(price)}</dd>
        </div>
        <div className="product-detail-group product-detail-stock">
          <dt>Available Stock</dt>
          <dd className="product-stock">
            {stock} {unitLabel}
          </dd>
        </div>
      </dl>

      {status.note ? (
        <p className="product-note">{status.note}</p>
      ) : (
        <div className="product-note product-note-empty" aria-hidden="true" />
      )}
    </article>
  )
}

export default ProductCard
