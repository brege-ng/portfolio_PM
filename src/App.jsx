import ProgressBar from './components/ProgressBar'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Realisations from './components/Realisations'
import Formation from './components/Formation'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div id="top">
      <ProgressBar />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Realisations />
        <Formation />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
