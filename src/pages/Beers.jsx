import { useScrollReveal } from '../hooks/useScrollReveal'
import HpCard from '../components/HpCard'
import './Beers.css'

const beerItems = [
  { image: '/images/anchor.png', alt: 'Anchor', category: 'ស្រាបៀរ', title: 'Anchor', price: '1 យួរ​ 20000 រៀល' },
  { image: '/images/ganzberg.png', alt: 'Ganzberg', category: 'ស្រាបៀរ', title: 'Ganzberg', price: '1 យួរ​ 20000 រៀល' },
  { image: '/images/hanuman.png', alt: 'Hanuman', category: 'ស្រាបៀរ', title: 'Hanuman', price: '1 យួរ​ 20000 រៀល' },
  { image: '/images/hanumanBlack.png', alt: 'Black Hanuman', category: 'ស្រាបៀរ', title: 'Black Hanuman', price: '1 យួរ​ 20000 រៀល' },
  { image: '/images/cambodia.png', alt: 'Cambodia', category: 'ស្រាបៀរ', title: 'Cambodia', price: '1 យួរ​ 20000 រៀល' },
  { image: '/images/tigerCan.webp', alt: 'Tiger', category: 'ស្រាបៀរ', title: 'Tiger', price: '1 យួរ​ 20000 រៀល' },
  { image: '/images/abcRed.png', alt: 'Red ABC', category: 'ស្រាបៀរ', title: 'Red ABC', price: '1 កំប៉ុង 8000 រៀល' },
  { image: '/images/abcBlack.png', alt: 'Black ABC', category: 'ស្រាបៀរ', title: 'Black ABC', price: '1 កំប៉ុង 7000 រៀល' },
  { image: '/images/abcGold.png', alt: 'Gold ABC', category: 'ស្រាបៀរ', title: 'Gold ABC', price: '1 កំប៉ុង 5000 រៀល' },
  { image: '/images/kurd.png', alt: 'Krud', category: 'ស្រាបៀរ', title: 'Krud', price: '1 យួរ​ 20000 រៀល' },
  { image: '/images/vatanac.png', alt: 'Vattanac', category: 'ស្រាបៀរ', title: 'Vattanac', price: '1 យួរ​ 25000 រៀល' },
  { image: '/images/tigerBottle.webp', alt: 'Bottle Tiger', category: 'ស្រាបៀរ', title: 'Bottle Tiger', price: '1 ដប 6000 រៀល' },
  { image: '/images/jinro.png', alt: 'Jinro', category: 'ស្រាបៀរ', title: 'Jinro', price: '1 ដប 8000 រៀល' },
  { image: '/images/phpfw8pbp-1644314723-removebg-preview.png', alt: 'Vital', category: 'ទឹកសុទ្ធ', title: 'Vital', price: '2000 រៀល' },
]

export default function Beers() {
  useScrollReveal()

  return (
    <main className="beers-main">
      <div className="soup_label">ស្រាបៀរ​ និង​ ទឹក</div>
      <div className="label2">
        <p>ទឹកកក 1 ធុង​ 2000 រៀល</p>
        <p>ដូរក្រវិលកំប៉ុងគ្រប់ប្រភេទ​ 1 ក្រវិល 2000 រៀល</p>
      </div>
      <div className="list-view-container">
        {beerItems.map((item, i) => (
          <HpCard key={i} {...item} />
        ))}
      </div>
    </main>
  )
}