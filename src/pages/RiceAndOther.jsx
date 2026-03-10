import { useScrollReveal } from '../hooks/useScrollReveal'
import HpCard from '../components/HpCard'
import './RiceAndOther.css'

const riceItems = [
  { image: '/images/riceEgg.png', alt: 'បាយឆាពងទា', category: 'បាយ', title: 'បាយឆាពងទា', price: '6000 រៀល' },
  { image: '/images/beefFriedRice-removebg-preview.png', alt: 'បាយឆាសាច់គោ', category: 'បាយ', title: 'បាយឆាសាច់គោ', price: '8000 រៀល' },
  { image: '/images/shrimp-removebg-preview.png', alt: 'បាយឆាបង្គា', category: 'បាយ', title: 'បាយឆាបង្គា', price: '10000 រៀល' },
  { image: '/images/mreasProv-removebg-preview.png', alt: 'បាយឆាសាច់គោម្រះព្រៅ', category: 'បាយ', title: 'បាយឆាសាច់គោម្រះព្រៅ', price: '12000 រៀល' },
  { image: '/images/lokLak-removebg-preview.png', alt: 'បាយឆាឡុកឡាក់', category: 'បាយ', title: 'បាយឆាឡុកឡាក់', price: '12000 រៀល' },
  { image: '/images/galic-removebg-preview.png', alt: 'បាយឆាខ្ទឹមស', category: 'បាយ', title: 'បាយឆាខ្ទឹមស', price: '12000 រៀល' },
  { image: '/images/rice-removebg-preview.png', alt: 'បាយស', category: 'បាយ', title: 'បាយស', price: '3000 រៀល' },
]

const dishItems = [
  { image: '/images/sajKoLngor-removebg-preview.png', alt: 'សាច់គោបំពងល្ង', category: 'ម្ហូប និង គ្រឿងក្លែម', title: 'សាច់គោបំពងល្ង', price: '12000 រៀល' },
  { image: '/images/bananaChicken-removebg-preview.png', alt: 'មាន់ឆឺងចេកខ្ចី', category: 'ម្ហូប និង គ្រឿងក្លែម', title: 'មាន់ឆឺងចេកខ្ចី', price: '15000 រៀល' },
  { image: '/images/prouySalmon-removebg-preview.png', alt: 'ព្រុយត្រីបំពង', category: 'ម្ហូប និង គ្រឿងក្លែម', title: 'ព្រុយត្រីបំពង', price: '12000 រៀល' },
  { image: '/images/friedShrimp.png', alt: 'បង្គាឆា', category: 'ម្ហូប និង គ្រឿងក្លែម', title: 'បង្គាឆា', price: '20000 រៀល និង 40000 រៀល' },
  { image: '/images/friedSquid-removebg-preview.png', alt: 'មឺកឆា', category: 'ម្ហូប និង គ្រឿងក្លែម', title: 'មឺកឆា', price: '20000 រៀល និង 40000 រៀល' },
  { image: '/images/ngeav.png', alt: 'ងាវឆា', category: 'ម្ហូប និង គ្រឿងក្លែម', title: 'ងាវឆា', price: '20000 រៀល និង 40000 រៀល' },
  { image: '/images/salmon-removebg-preview.png', alt: 'ត្រីសាលម៉ុន', category: 'ម្ហូប និង គ្រឿងក្លែម', title: 'ត្រីសាលម៉ុន', price: '30000 រៀល និង 60000 រៀល' },
]

export default function RiceAndOther() {
  useScrollReveal()

  return (
    <main className="rice-main">
      <div className="content">
        <div className="soup_label">ប្រភេទ​ បាយឆា</div>
        <div className="list-view-container">
          {riceItems.map((item, i) => <HpCard key={i} {...item} />)}
        </div>

        <div className="soup_label">ប្រភេទ​ ម្ហូប រឺ គ្រឿងក្លែម</div>
        <div className="list-view-container">
          {dishItems.map((item, i) => <HpCard key={i} {...item} />)}
        </div>
      </div>
    </main>
  )
}