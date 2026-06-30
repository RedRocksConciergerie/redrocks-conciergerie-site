import Header      from './components/Header'
import Hero        from './components/Hero'
import About       from './components/About'
import Services    from './components/Services'
import Process     from './components/Process'
import Zones       from './components/Zones'
import WhyUs       from './components/WhyUs'
import Pricing     from './components/Pricing'
import Testimonials from './components/Testimonials'
import Faq         from './components/Faq'
import Contact     from './components/Contact'
import Footer      from './components/Footer'
import FloatingContact from './components/FloatingContact'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Zones />
        <WhyUs />
        <Pricing />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
