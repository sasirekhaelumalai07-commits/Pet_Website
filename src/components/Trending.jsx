import { trendingCategories } from '../data'
import './Trending.css'

export default function Trending() {
  return (
    <section id="trending" className="section">
      <div className="section-header">
        <span className="section-label">Trending Categories</span>
        <h2>Top picks for every pet family</h2>
      </div>

      <div className="trending-grid">
        {trendingCategories.map((item, index) => (
          <article key={item.title} className={`trend-card ${index % 2 === 1 ? 'reverse' : ''}`}>
            <div className="trend-image">
              <img src={item.image} alt={item.title} />
            </div>
            <div className="trend-copy">
              <span className="trend-badge">{item.badge}</span>
              <h3 style={{display:'flex',justifyContent:'center'}}> {item.title}</h3>
              <p style={{display:'flex',justifyContent:'center'}}>{item.description}</p>
              <a href="#featured" className="button button-secondary small">
                Explore
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
