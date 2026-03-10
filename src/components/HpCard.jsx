import './HpCard.css'

export default function HpCard({ image, alt, category, title, price }) {
  return (
    <article className="hp-card">
      <div className="hp-card-image-wrapper">
        <img src={image} alt={alt} className="hp-card-image" />
      </div>
      <div className="hp-card-content">
        <div className="hp-card-main-info">
          <a href="#" className="hp-card-title-link">
            <div className="hp-card-category">{category}</div>
            <h3 className="hp-card-title">{title}</h3>
          </a>
        </div>
        <footer className="hp-card-footer">
          <span className="hp-card-price">{price}</span>
        </footer>
      </div>
    </article>
  )
}