import TakeAppLanding from '@/components/sections/AppLanding'
import FAQ from '@/components/sections/FaqSections'
import FooterSection from '@/components/sections/FooterSection'
import LocalBusinessSection from '@/components/sections/LocalBusinessSection'
import PartnersSection from '@/components/sections/PartenersSection'
import PricingSection from '@/components/sections/PricingSection'
import CustomerTestimonials from '@/components/sections/TestimonialSection'
import React from 'react'

const HomePage = () => {
  return (
    <div className='flex flex-col h-full w-full'>
      <TakeAppLanding />
      <LocalBusinessSection />
      <CustomerTestimonials />
      <PricingSection />
      <FAQ />
      <PartnersSection />
      <FooterSection />
    </div>
  )
}

export default HomePage