import Header from '@/components/Header'
import Hero from '@/components/Hero'
import WhatThisIs from '@/components/WhatThisIs'
import HowItWorks from '@/components/HowItWorks'
import WhatIsIncluded from '@/components/WhatIsIncluded'
import Benefits from '@/components/Benefits'
import WhoItsFor from '@/components/WhoItsFor'
import OfferCoaching from '@/components/OfferCoaching'
import UpcomingMailer from '@/components/UpcomingMailer'
import PricingNote from '@/components/PricingNote'
import CampaignTimeline from '@/components/CampaignTimeline'
import QRTracking from '@/components/QRTracking'
import FAQ from '@/components/FAQ'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

// Future: fetch mailer listings, pricing, and availability from a CMS or database here.

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <WhatThisIs />
      <HowItWorks />
      <WhatIsIncluded />
      <Benefits />
      <WhoItsFor />
      <OfferCoaching />
      <UpcomingMailer />
      <PricingNote />
      <CampaignTimeline />
      <QRTracking />
      <FAQ />
      <ContactForm />
      <Footer />
    </main>
  )
}
