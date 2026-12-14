import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Pricing from './components/Pricing'
import PortfolioNote from './components/PortfolioNote'
import About from './components/About'
import Contact from './components/Contact'
import Marquee from './components/Marquee'
import Footer from './components/Footer'
import DiscussModal from './components/DiscussModal'
import { AppProviders, useLanguage } from './i18n/AppProviders'
import './App.css'

function AppContent() {
  const { t } = useLanguage()

  return (
    <div className="app-bg" id="top">
      <div className="app-grid" aria-hidden="true" />
      <div className="app-blob" aria-hidden="true" />
      <div className="app-shell">
        <a className="skip-link" href="#main">
          {t.skipLink}
        </a>
        <Header />
        <main id="main">
          <Hero />
          <Projects />
          <Pricing />
          <PortfolioNote />
          <About />
          <Contact />
        </main>
        <Marquee />
        <Footer />
        <DiscussModal />
      </div>
    </div>
  )
}

function App() {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  )
}

export default App