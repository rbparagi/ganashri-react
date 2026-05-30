// App.jsx — Root component. Import all sections here.
// ← To add/remove a section, just add/remove it here.
import TopBar      from './components/TopBar'
import Navbar      from './components/Navbar'
import Hero        from './components/Hero'
import TrustStrip  from './components/TrustStrip'
import About       from './components/About'
import Products    from './components/Products'
import Process     from './components/Process'
import Quality     from './components/Quality'
import WhyUs       from './components/WhyUs'
import Gallery     from './components/Gallery'
import Contact     from './components/Contact'
import Footer      from './components/Footer'
import FloatingCTA from './components/FloatingCTA'

export default function App() {
  return (
    <>
      <TopBar />
      <Navbar />
      <Hero />
      <TrustStrip />
      <About />
      <Products />
      <Process />
      <Quality />
      <WhyUs />
      <Gallery />
      <Contact />
      <Footer />
      <FloatingCTA />
    </>
  )
}
