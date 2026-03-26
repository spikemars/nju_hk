import React from 'react'
import { SiteHeader } from '../components/layout/SiteHeader'
import { SiteFooter } from '../components/layout/SiteFooter'
import { HeroSection } from '../sections/home/HeroSection'
import { ServicesSection } from '../sections/home/ServicesSection'
import { AdvantagesSection } from '../sections/home/AdvantagesSection'
import { CasesSection } from '../sections/home/CasesSection'
import { InsightsSection } from '../sections/home/InsightsSection'
import { CTASection } from '../sections/home/CTASection'
import { ContactSection } from '../sections/home/ContactSection'

const HomePage: React.FC = () => (
  <>
    <SiteHeader />
    <main>
      <HeroSection />
      <ServicesSection />
      <AdvantagesSection />
      <CasesSection />
      <InsightsSection />
      <CTASection />
      <ContactSection />
    </main>
    <SiteFooter />
  </>
)

export default HomePage
