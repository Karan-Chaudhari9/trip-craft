import React from 'react'
import Hero from './components/Hero'
import FeaturedDestinations from './components/FeaturedDestinations'
import Services from './components/Services'
import Offers from './components/Offers'
import Testimonials from './components/Testimonials'
import TrustedPartners from './components/TrustedPartners'
import CallToAction from './components/CallToAction'

function Home() {
  return (
    <div className="w-full">
      <Hero />
      <FeaturedDestinations />
      <Services />
      <Offers />
      <Testimonials />
      <TrustedPartners />
      <CallToAction />
    </div>
  )
}

export default Home
