import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/home/Hero'
import Portfolio from '@/components/sections/home/Portfolio'
import Testimonials from '@/components/sections/home/Testimonials'
import Blog from '@/components/sections/home/Blog'
import CtaFooter from '@/components/sections/home/CtaFooter'
import WhatsAppButton from '@/components/ui/WhatsAppButton'

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Portfolio />
        <Testimonials />
        <Blog />
        <CtaFooter />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
