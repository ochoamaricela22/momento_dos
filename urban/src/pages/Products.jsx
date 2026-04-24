import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { getProducts } from '../services/productService'
import { formatPrice } from '../helpers/formatHelpers'
import './Products.css'

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-card__image">
        <span>{product.icon}</span>
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__desc">{product.description}</p>
        <div className="product-card__footer">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          <button className="product-card__btn">Añadir</button>
        </div>
      </div>
    </div>
  )
}

function Products() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    getProducts().then(setProducts)
  }, [])

  return (
    <>
      <Header />

      <main className="products-page">
        <section className="products-hero">
          <div className="container">
            <h1>Nuestra Colección</h1>
            <p>Estilo urbano para cada ocasión</p>
          </div>
        </section>

        <section className="products-grid-section">
          <div className="container">
            <div className="products-grid">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default Products