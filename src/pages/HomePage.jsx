import React from 'react'
import HeroSection from '../section/HeroSection'
import ServiceSection from '../section/ServiceSection'
import EventTypeSection from '../section/EventTypeSection'
import CTASection from '../section/CTASection'

function HomePage() {
  return (
    <div>
      <HeroSection/>
      <ServiceSection/>
      <EventTypeSection/>
      {/* 3D Experience Section */}
      <CTASection/>
      </div>
  )
}

export default HomePage