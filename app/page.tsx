import { Suspense } from 'react'
import HomeClient from '@/components/HomeClient'
import HeroContent from '@/components/HeroContent'
import ContactSection from '@/components/ContactSection'

export default function HomePage() {
  return (
    <Suspense
      fallback={<div className="h-[85vh]  animate-pulse bg-neutral-100" />}
    >
      <HeroContent />
      <HomeClient />
       <ContactSection />
    </Suspense>
  )
}