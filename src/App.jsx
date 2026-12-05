import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import PortfolioNote from './components/PortfolioNote'
import About from './components/About'
import Contact from './components/Contact'
import Marquee from './components/Marquee'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app-bg" id="top">
      <div className="app-grid" aria-hidden="true" />
      <div className="app-blob" aria-hidden="true" />
      <div className="app-shell">
        <a className="skip-link" href="#main">
          Ба мундариҷа гузаштан
        </a>
        <Header />
        <main id="main">
          <Hero />
          <Projects />
          <PortfolioNote />
          <About />
          <Contact />
        </main>
        <Marquee />
        <Footer />
      </div>
    </div>
  )
}

export default App