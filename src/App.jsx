import Header      from './components/Header'
import Hero        from './components/Hero'
import About       from './components/About'
import Services    from './components/Services'
import Zones       from './components/Zones'
import WhyUs       from './components/WhyUs'
import Pricing     from './components/Pricing'
import Testimonials from './components/Testimonials'
import Contact     from './components/Contact'
import Footer      from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Zones />
        <WhyUs />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
