import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Footer from "./components/Footer"
import Features from "./components/Feature"
import About from "./components/About"

const HomePage = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Features/>
      <About/>
      <Footer/>
    </div>
  )
}

export default HomePage
