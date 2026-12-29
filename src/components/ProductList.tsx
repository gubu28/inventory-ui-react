import { useId } from 'react'
import ProductCard from './ProductCard'
import type { Product } from '../types/product'
import './ProductList.css'

interface ProductListProps {
  products: Product[]
}

const ProductList = ({ products }: ProductListProps) => {
  const headingId = useId()
  const itemLabel = products.length === 1 ? 'item' : 'items'

  return (
    <section className="product-list-section" aria-labelledby={headingId}>
      <div className="section-heading">
        <h2 id={headingId}>All Products</h2>
        <p>
          Showing {products.length} {itemLabel} stored in{' '}
          <span className="state-type">useState&lt;Product[]&gt;</span>
        </p>
      </div>

      {products.length === 0 ? (
        <div className="product-list-empty">
          <p>No products found</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ProductList
