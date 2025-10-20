import React from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import Features from '../components/Features'
import HowItWorks from '../components/HowItWorks'
import About from '../components/About'
import ContactForm from '../components/ContactForm'

export default function LandingPage() {
  const location = useLocation() as any
  React.useEffect(() => {
    const id = location?.state?.scrollTo as string | undefined
    if (id) {
      // delay a tick to allow sections to render
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    }
  }, [location?.state])
  return (
    <div>
      <Hero />
      <Features />
      <HowItWorks />
      <About />
      <ContactForm />
    </div>
  )
}
