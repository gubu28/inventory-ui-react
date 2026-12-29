import { useState } from 'react'
import AddProductForm from './components/AddProductForm'
import ProductList from './components/ProductList'
import type { Product } from './types/product'
import './App.css'

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Wireless Mechanical Keyboard',
    price: 4999,
    stock: 12,
  },
  {
    id: 2,
    name: 'Ergonomic Wireless Mouse',
    price: 1299,
    stock: 3,
  },
  {
    id: 3,
    name: 'USB-C Multiport Hub',
    price: 2499,
    stock: 0,
  },
  {
    id: 4,
    name: 'Laptop Aluminium Stand',
    price: 1899,
    stock: 18,
  },
]

const App = () => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS)

  const handleAddProduct = (newProduct: Omit<Product, 'id'>) => {
    setProducts((prevProducts) => {
      const nextId =
        prevProducts.length === 0
          ? 1
          : Math.max(...prevProducts.map((product) => product.id)) + 1

      return [...prevProducts, { id: nextId, ...newProduct }]
    })
  }

  return (
    <main className="app">
      <AddProductForm onAddProduct={handleAddProduct} />
      <ProductList products={products} />
    </main>
  )
}

export default App
