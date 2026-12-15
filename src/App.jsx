import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import {
  About,
  Clients,
  Contact,
  Editions,
  FloatingCall,
  Faq,
  Footer,
  Industries,
  Platforms,
  Process,
  Solutions,
  UpgradeBand,
  Voice,
} from './components/sections/Sections.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Clients />
        <About />
        <Solutions />
        <Platforms />
        <Editions />
        <UpgradeBand />
        <Process />
        <Industries />
        <Voice />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingCall />
    </>
  )
}
