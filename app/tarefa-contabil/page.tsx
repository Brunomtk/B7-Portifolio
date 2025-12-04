"use client"

import { useState, useEffect } from "react"
import Loading from "@/components/loading"
import AnimatedSection from "@/components/animated-section"
import Header from "@/components/header"
import Footer from "@/components/footer"
import TarefaContabilHero from "@/components/tarefa-contabil/hero"
import TarefaContabilFeatures from "@/components/tarefa-contabil/features"
import TarefaContabilGallery from "@/components/tarefa-contabil/gallery"
import TarefaContabilBenefits from "@/components/tarefa-contabil/benefits"
import TarefaContabilTestimonials from "@/components/tarefa-contabil/testimonials"
import TarefaContabilPricing from "@/components/tarefa-contabil/pricing"

export default function TarefaContabilPage() {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <Header />
      <AnimatedSection animation="fade-in">
        <TarefaContabilHero />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={200}>
        <TarefaContabilFeatures />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={300}>
        <TarefaContabilGallery />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={400}>
        <TarefaContabilBenefits />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={500}>
        <TarefaContabilTestimonials />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={600}>
        <TarefaContabilPricing />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={700}>
        <Footer />
      </AnimatedSection>
    </div>
  )
}
