"use client"

import { useState, useEffect } from "react"
import Loading from "@/components/loading"
import AnimatedSection from "@/components/animated-section"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ComerciouHero from "@/components/comerciou/hero"
import ComerciouFeatures from "@/components/comerciou/features"
import ComerciouGallery from "@/components/comerciou/gallery"
import ComerciouBenefits from "@/components/comerciou/benefits"
import ComerciouTestimonials from "@/components/comerciou/testimonials"
import ComerciouPricing from "@/components/comerciou/pricing"

export default function ComerciouERPPage() {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900">
      <Header />
      <AnimatedSection animation="fade-in">
        <ComerciouHero />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={200}>
        <ComerciouFeatures />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={300}>
        <ComerciouGallery />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={400}>
        <ComerciouBenefits />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={500}>
        <ComerciouTestimonials />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={600}>
        <ComerciouPricing />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={700}>
        <Footer />
      </AnimatedSection>
    </div>
  )
}
