/**  
 * @file Home.tsx  
 * @description Single-page home for the Hong Kong Nanjing University Alumni Entrepreneurship Service Center.  
 * It composes all main sections (hero, services, advantages, cases, insights, contact) with an airy, trust-focused layout.  
 */

import React from 'react'
import { SiteHeader } from '../components/layout/SiteHeader'
import { SiteFooter } from '../components/layout/SiteFooter'
import { HeroSection } from '../sections/home/HeroSection'
import { ServicesSection } from '../sections/home/ServicesSection'
import { AdvantagesSection } from '../sections/home/AdvantagesSection'
import { CasesSection } from '../sections/home/CasesSection'
import { InsightsSection } from '../sections/home/InsightsSection'
import { ContactSection } from '../sections/home/ContactSection'
import { CTASection } from '../sections/home/CTASection'

/**  
 * @description Root home page that assembles all major sections with global header and footer.  
 */
const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader />
      <main className="pt-20">
        <HeroSection />
        <ServicesSection />
        <AdvantagesSection />
        <CasesSection />
        <InsightsSection />
        <ContactSection />
        <CTASection />
      </main>
      <SiteFooter />
    </div>
  )
}

export default Home