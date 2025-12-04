"use client"

import { useState, useEffect } from "react"
import Loading from "@/components/loading"
import AnimatedSection from "@/components/animated-section"
import Header from "@/components/header"
import Footer from "@/components/footer"
import TrafegoPagoHero from "@/components/trafego-pago/hero"
import TrafegoPagoFeatures from "@/components/trafego-pago/features"
import TrafegoPagoGallery from "@/components/trafego-pago/gallery"
import TrafegoPagoBenefits from "@/components/trafego-pago/benefits"
import TrafegoPagoTestimonials from "@/components/trafego-pago/testimonials"
import TrafegoPagoPricing from "@/components/trafego-pago/pricing"

export default function TrafegoPagoPage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <Loading />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />
      <AnimatedSection animation="fade-in">
        <TrafegoPagoHero />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={200}>
        <TrafegoPagoFeatures />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={300}>
        <TrafegoPagoGallery />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={400}>
        <TrafegoPagoBenefits />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={500}>
        <TrafegoPagoTestimonials />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={600}>
        <TrafegoPagoPricing />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={700}>
        <Footer />
      </AnimatedSection>
    </div>
  )
}
