import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TrustBar from '@/components/TrustBar'
import Fleet from '@/components/Fleet'
import Routes from '@/components/Routes'
import HowItWorks from '@/components/HowItWorks'
import WhyUs from '@/components/WhyUs'
import Testimonials from '@/components/Testimonials'
import Coverage from '@/components/Coverage'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

const WA_NUMBER = '521XXXXXXXXXX'
const WA_MESSAGE = encodeURIComponent('Hola, me gustaría cotizar un envío.')
export const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`

export default function App() {
  return (
    <>
      {/* Background orbs — fixed, always visible */}
      <div className="bg-orb orb-blue" />
      <div className="bg-orb orb-indigo" />
      <div className="bg-orb orb-mint" />
      <div className="bg-orb orb-sky" />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <TrustBar />
          <Fleet />
          <Routes />
          <HowItWorks />
          <WhyUs />
          <Testimonials />
          <Coverage />
          <FinalCTA />
        </main>
        <Footer />
      </div>

      <WhatsAppButton />
    </>
  )
}
