import { petCategories } from '../data'
import './ShopByPet.css'

export default function ShopByPet() {
  return (
    <section id="shop" className="section panel soft">
      <div className="section-header">
        <div>
          <span className="section-label">Shop By Pet</span>
          <h2>Find essentials by pet type</h2>
        </div>
        <p>Choose the perfect products for your dog, cat, bird, rabbit, fish, or hamster.</p>
      </div>

      <div className="category-scroll">
  <div className="category-grid">
    {petCategories.map((category) => (
      <div key={category.name} className="category-item">
        <button type="button" className="category-card">
          <div className="category-image-wrap">
            <img src={category.image} alt={category.name} />
          </div>
          <span>{category.name}</span>
        </button>
      </div>
    ))}
  </div>
</div>
    </section>
  )
}
