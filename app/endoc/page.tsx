"use client"

import { useState, useEffect } from "react"
import Loading from "@/components/loading"
import AnimatedSection from "@/components/animated-section"
import Header from "@/components/header"
import Footer from "@/components/footer"
import EndocHero from "@/components/endoc/hero"
import EndocFeatures from "@/components/endoc/features"
import EndocGallery from "@/components/endoc/gallery"
import EndocBenefits from "@/components/endoc/benefits"
import EndocTestimonials from "@/components/endoc/testimonials"
import EndocPricing from "@/components/endoc/pricing"

export default function EndocPage() {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-orange-900 to-slate-900">
      <Header />
      <AnimatedSection animation="fade-in">
        <EndocHero />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={200}>
        <EndocFeatures />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={300}>
        <EndocGallery />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={400}>
        <EndocBenefits />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={500}>
        <EndocTestimonials />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={600}>
        <EndocPricing />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={700}>
        <Footer />
      </AnimatedSection>
    </div>
  )
}
