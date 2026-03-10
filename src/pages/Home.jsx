
import HpCard from '../components/HpCard'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './Home.css'

const soupCards = [
  { image: '/images/soup15000.png', alt: 'ស៊ុបសុីឈាន់ 15000រៀល', category: 'ស៊ុបសុីឈាន់', title: 'តម្លៃ​ : 15000រៀល', desc: 'មានបន្លែមួយឈុត និង​ សាច់មួយឈុត​' },
  { image: '/images/soup30000.png', alt: 'ស៊ុបសុីឈាន់ 30000រៀល', category: 'ស៊ុបសុីឈាន់​', title: 'តម្លៃ​ : 30000រៀល', desc: 'មានបន្លែមួយឈុត​ មាន់ខ្មៅx5 សាច់រុំផ្សិតx5 ឈាមទានិងពេាះគោ​ និង ប្រហិតx8' },
  { image: '/images/soup50000.png', alt: 'ស៊ុបសុីឈាន់ 50000រៀល', category: 'ស៊ុបសុីឈាន់', title: 'តម្លៃ​ : 50000រៀល', desc: 'មានបន្លែមួយឈុត​ មាន់ខ្មៅx6 ឈាមទានិងពេាះគោ សាច់រុំផ្សិតx6​ បង្គារx6 សាច់គោx6 និង ប្រហិតx8' },
]

const bbqCards = [
  { image: '/images/BBQ35000.png', alt: 'សាច់អាំង 35000រៀល', category: 'សាច់អាំង', title: 'តម្លៃ​ : 35000រៀល', desc: 'មានបន្លែមួយឈុត បង្គារx4 សាច់គោx5 មាន់ខ្មៅx5 និងសាច់រុំផ្សិតx5' },
  { image: '/images/BBQ50000.png', alt: 'សាច់អាំង 50000រៀល', category: 'សាច់អាំង​', title: 'តម្លៃ​ : 50000រៀល', desc: 'មានបន្លែមួយឈុត បង្គារx6 សាច់គោx6 មាន់ខ្មៅx12 និងសាច់រុំផ្សិតx6' },
]

const extraItems = [
  { image: '/images/vegetable.png', alt: 'ឈុតបន្លែ', category: 'បន្លែ និង​ សាច់ថែម', title: 'ឈុតបន្លែ', price: '8000 រៀល និង​ 10000 រៀល' },
  { image: '/images/meetRollMr.jpg', alt: 'សាច់រុំផ្សិត', category: 'បន្លែ និង​ សាច់ថែម', title: 'សាច់រុំផ្សិត', price: '6000 រៀល' },
  { image: '/images/blackChicken (2).png', alt: 'មាន់ខ្មៅ', category: 'បន្លែ និង​ សាច់ថែម', title: 'មាន់ខ្មៅ', price: '5000 រៀល' },
  { image: '/images/shrim.jpg', alt: 'បង្គារ', category: 'បន្លែ និង​ សាច់ថែម', title: 'បង្គារ', price: '6000 រៀល' },
  { image: '/images/squid.jpg', alt: 'មឹក', category: 'បន្លែ និង​ សាច់ថែម', title: 'មឹក', price: '8000 រៀល' },
  { image: '/images/cheamDuck.jpg', alt: 'ឈាមទានិងពេាះគោ', category: 'បន្លែ និង​ សាច់ថែម', title: 'ឈាមទានិងពេាះគោ', price: '5000 រៀល' },
  { image: '/images/beefMeat.jpg', alt: 'សាច់គោ', category: 'បន្លែ និង​ សាច់ថែម', title: 'សាច់គោ', price: '5000 រៀល' },
]

export default function Home() {
  useScrollReveal()

  return (
    <main>
      <div className="contianer">
        <div className="content">

          {/* Soup Section */}
          <div className="soup_label">ស៊ុប</div>
          <section className="prod-showcase-hero reveal">
            <div className="prod-showcase-hero-container">
              <figure className="prod-showcase-hero-image-wrapper">
                <img className="prod-showcase-hero-image" src="/images/soup-removebg-preview.png" alt="ស៊ុបសុីឈាន់" />
              </figure>
              <div className="prod-showcase-hero-content">
                <h1 className="prod-showcase-hero-title">ស៊ុបសុីឈាន់​ ឈុតធំ និង ឈុតតូច</h1>
                <p className="prod-showcase-hero-price">តម្លៃ : 15000រៀល , 30000រៀល និង​ 50000​​​​រៀល</p>
              </div>
            </div>
          </section>

          <div className="cards-grid-container">
            {soupCards.map((card, i) => (
              <article className="pdc-card" key={i}>
                <a href="#" className="pdc-card-link">
                  <div className="pdc-card-image-container">
                    <img src={card.image} alt={card.alt} className="pdc-card-image" />
                  </div>
                  <div className="pdc-card-content">
                    <span className="pdc-card-category">{card.category}</span>
                    <h3 className="pdc-card-title">{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                </a>
              </article>
            ))}
          </div>

          {/* BBQ Section */}
          <div className="soup_label">សាច់អាំង</div>
          <section className="prod-showcase-hero reveal">
            <div className="prod-showcase-hero-container reverse">
              <figure className="prod-showcase-hero-image-wrapper">
                <img className="prod-showcase-hero-image" src="/images/bbq.png" alt="សាច់អាំង" />
              </figure>
              <div className="prod-showcase-hero-content">
                <h1 className="prod-showcase-hero-title">សាច់អាំង​ ឈុតធំ និង ឈុតតូច</h1>
                <p className="prod-showcase-hero-price">តម្លៃ : 35000រៀល និង​ 50000​​​​រៀល</p>
              </div>
            </div>
          </section>

          <div className="cards-grid-container">
            {bbqCards.map((card, i) => (
              <article className="pdc-card" key={i}>
                <a href="#" className="pdc-card-link">
                  <div className="pdc-card-image-container">
                    <img src={card.image} alt={card.alt} className="pdc-card-image" />
                  </div>
                  <div className="pdc-card-content">
                    <span className="pdc-card-category">{card.category}</span>
                    <h3 className="pdc-card-title">{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                </a>
              </article>
            ))}
          </div>

          {/* Extras Section */}
          <div className="soup_label">បន្លែ និង សាច់</div>
          <div className="list-view-container">
            {extraItems.map((item, i) => (
              <HpCard key={i} {...item} />
            ))}
          </div>

        </div>
      </div>
    </main>
  )
}