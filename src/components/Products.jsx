import { featuredProducts } from '../data'
import './Products.css'

export default function Products() {
  return (
    <section id="featured" className="section panel soft">
      <div className="section-header">
        <span className="section-label">Featured Products</span>
        <h2>Shop our curated pet essentials</h2>
      </div>

      <div className="product-grid row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
        {featuredProducts.map((product) => (
          <div key={product.name} className="col">
            <article className="product-card h-100">
              <div className="product-image-wrap">
                <img src={product.image} alt={product.name} />
                <button type="button" className="add-button" aria-label={`Add ${product.name} to cart`}>
                  +
                </button>
              </div>
              <div className="product-copy">
                <h4>{product.name}</h4>
                <span>{product.price}</span>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}
