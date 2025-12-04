"use client"

import { useState, useEffect } from "react"
import Loading from "@/components/loading"
import AnimatedSection from "@/components/animated-section"
import Header from "@/components/header"
import Footer from "@/components/footer"
import SupervisaoHero from "@/components/supervisao/hero"
import SupervisaoFeatures from "@/components/supervisao/features"
import SupervisaoGallery from "@/components/supervisao/gallery"
import SupervisaoBenefits from "@/components/supervisao/benefits"
import SupervisaoTestimonials from "@/components/supervisao/testimonials"
import SupervisaoPricing from "@/components/supervisao/pricing"

export default function SupervisaoPage() {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
      <Header />
      <AnimatedSection animation="fade-in">
        <SupervisaoHero />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={200}>
        <SupervisaoFeatures />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={300}>
        <SupervisaoGallery />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={400}>
        <SupervisaoBenefits />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={500}>
        <SupervisaoTestimonials />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={600}>
        <SupervisaoPricing />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={700}>
        <Footer />
      </AnimatedSection>
    </div>
  )
}
