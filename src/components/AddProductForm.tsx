import { type FormEvent, useId, useRef, useState } from 'react'
import type { Product } from '../types/product'
import './AddProductForm.css'

interface AddProductFormProps {
  onAddProduct: (product: Omit<Product, 'id'>) => void
}

interface FormErrors {
  name?: string
  price?: string
  stock?: string
}

const AddProductForm = ({ onAddProduct }: AddProductFormProps) => {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<keyof FormErrors, boolean>>({
    name: false,
    price: false,
    stock: false,
  })
  const [statusMessage, setStatusMessage] = useState('')

  const headingId = useId()
  const nameId = useId()
  const priceId = useId()
  const stockId = useId()
  const nameErrorId = useId()
  const priceErrorId = useId()
  const stockErrorId = useId()

  const nameRef = useRef<HTMLInputElement>(null)
  const priceRef = useRef<HTMLInputElement>(null)
  const stockRef = useRef<HTMLInputElement>(null)

  const validateField = (
    field: keyof FormErrors,
    value: string
  ): string | undefined => {
    const trimmed = value.trim()

    if (field === 'name') {
      if (!trimmed) return 'Enter a product name.'
      return undefined
    }

    if (field === 'price') {
      if (!trimmed) return 'Enter a price.'
      const parsed = Number(trimmed)
      if (!Number.isFinite(parsed) || parsed < 0) {
        return 'Enter a price of 0 or more.'
      }
      return undefined
    }

    if (field === 'stock') {
      if (!trimmed) return 'Enter stock count.'
      const parsed = Number(trimmed)
      if (!Number.isInteger(parsed) || parsed < 0) {
        return 'Enter a whole number of 0 or more.'
      }
      return undefined
    }

    return undefined
  }

  const handleBlur = (field: keyof FormErrors, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
  }

  const handleChange = (field: keyof FormErrors, value: string) => {
    if (field === 'name') setName(value)
    if (field === 'price') setPrice(value)
    if (field === 'stock') setStock(value)

    if (statusMessage) setStatusMessage('')

    if (errors[field]) {
      const nextError = validateField(field, value)
      if (!nextError) {
        setErrors((prev) => ({ ...prev, [field]: undefined }))
      }
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: FormErrors = {
      name: validateField('name', name),
      price: validateField('price', price),
      stock: validateField('stock', stock),
    }

    setTouched({ name: true, price: true, stock: true })
    setErrors(nextErrors)

    if (nextErrors.name) {
      nameRef.current?.focus()
      return
    }
    if (nextErrors.price) {
      priceRef.current?.focus()
      return
    }
    if (nextErrors.stock) {
      stockRef.current?.focus()
      return
    }

    const trimmedName = name.trim()
    onAddProduct({
      name: trimmedName,
      price: Number(price.trim()),
      stock: Number(stock.trim()),
    })

    setName('')
    setPrice('')
    setStock('')
    setErrors({})
    setTouched({ name: false, price: false, stock: false })
    setStatusMessage(`Added "${trimmedName}" to inventory.`)
  }

  return (
    <section className="add-product-section" aria-labelledby={headingId}>
      <div className="section-heading">
        <h1 id={headingId}>Add New Product</h1>
        <p>Controlled form updating parent React state with no page reload</p>
      </div>

      <form
        className="add-product-card"
        onSubmit={handleSubmit}
        aria-labelledby={headingId}
        noValidate
      >
        <div className="form-field form-field-name">
          <label htmlFor={nameId}>Name</label>
          <input
            ref={nameRef}
            id={nameId}
            name="name"
            type="text"
            value={name}
            onChange={(event) => handleChange('name', event.target.value)}
            onBlur={(event) => handleBlur('name', event.target.value)}
            placeholder="e.g. Studio Headphones"
            autoComplete="off"
            enterKeyHint="next"
            required
            aria-invalid={touched.name && Boolean(errors.name)}
            aria-describedby={errors.name ? nameErrorId : undefined}
          />
          {errors.name && (
            <span id={nameErrorId} className="field-error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-field form-field-number">
          <label htmlFor={priceId}>Price (₹)</label>
          <input
            ref={priceRef}
            id={priceId}
            name="price"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={price}
            onChange={(event) => handleChange('price', event.target.value)}
            onBlur={(event) => handleBlur('price', event.target.value)}
            placeholder="e.g. 2499"
            autoComplete="off"
            enterKeyHint="next"
            required
            aria-invalid={touched.price && Boolean(errors.price)}
            aria-describedby={errors.price ? priceErrorId : undefined}
          />
          {errors.price && (
            <span id={priceErrorId} className="field-error" role="alert">
              {errors.price}
            </span>
          )}
        </div>

        <div className="form-field form-field-number">
          <label htmlFor={stockId}>Stock</label>
          <input
            ref={stockRef}
            id={stockId}
            name="stock"
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            value={stock}
            onChange={(event) => handleChange('stock', event.target.value)}
            onBlur={(event) => handleBlur('stock', event.target.value)}
            placeholder="e.g. 15"
            autoComplete="off"
            enterKeyHint="done"
            required
            aria-invalid={touched.stock && Boolean(errors.stock)}
            aria-describedby={errors.stock ? stockErrorId : undefined}
          />
          {errors.stock && (
            <span id={stockErrorId} className="field-error" role="alert">
              {errors.stock}
            </span>
          )}
        </div>

        <button type="submit" className="add-product-button">
          Add Product
        </button>

        <span className="visually-hidden" role="status" aria-live="polite">
          {statusMessage}
        </span>
      </form>
    </section>
  )
}

export default AddProductForm
