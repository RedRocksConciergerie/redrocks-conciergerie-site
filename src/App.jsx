import Header      from './components/Header'
import Hero        from './components/Hero'
import WhyUs       from './components/WhyUs'
import Services    from './components/Services'
import Process     from './components/Process'
import Pricing     from './components/Pricing'
import Testimonials from './components/Testimonials'
import About       from './components/About'
import Zones       from './components/Zones'
import CtaBand     from './components/CtaBand'
import Faq         from './components/Faq'
import Contact     from './components/Contact'
import Footer      from './components/Footer'
import FloatingContact from './components/FloatingContact'

/* Ordre pensé pour la conversion propriétaire :
   promesse (Hero) → bénéfices (WhyUs) → prestation (Services) → méthode
   (Process) → offre simple (Pricing) → preuve (Testimonials) → marque
   (About) → territoire (Zones) → relance (CtaBand) → objections (Faq)
   → action (Contact). */
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <Services />
        <Process />
        <Pricing />
        <Testimonials />
        <About />
        <Zones />
        <CtaBand />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
