import { Link } from 'react-router-dom'
import { Zap, MessageCircle } from 'lucide-react'
import Hero from '../components/sections/Hero'
import AboutPreview from '../components/sections/AboutPreview'
import ServicesGrid from '../components/sections/ServicesGrid'
import WhyChooseUs from '../components/sections/WhyChooseUs'
import Testimonials from '../components/sections/Testimonials'
import CallToAction from '../components/sections/CallToAction'

function Home() {
  return (
    <div>
      <Hero />
      <AboutPreview />
      <ServicesGrid />
      <WhyChooseUs />
      <Testimonials />
      <CallToAction />
    </div>
  )
}

export default Home
