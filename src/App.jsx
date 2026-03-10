import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Beers from './pages/Beers'
import Drink from './pages/Drink'
import RiceAndOther from './pages/RiceAndOther'
import './styles/style.css'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/beers" element={<Beers />} />
        <Route path="/drink" element={<Drink />} />
        <Route path="/rice-and-other" element={<RiceAndOther />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App