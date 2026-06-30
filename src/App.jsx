import './App.css'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ShopByPet from './components/ShopByPet.jsx'
import Trending from './components/Trending.jsx'
import Products from './components/Products.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
   <>
    <Navbar />
    <div className="page">
    
      <main>
        <Hero />
        <ShopByPet />
        <Trending />
        <Products />
      </main>
    
    </div>
    
      <Footer />
   </>
  )
}

export default App
