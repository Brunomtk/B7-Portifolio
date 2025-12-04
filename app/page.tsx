"use client"

import { useState, useEffect } from "react"
import Loading from "@/components/loading"
import AnimatedSection from "@/components/animated-section"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import ServicesSection from "@/components/services-section"
import TechnologiesSection from "@/components/technologies-section"
import ProjectsSection from "@/components/projects-section"
import GallerySection from "@/components/gallery-section"
import TestimonialsSection from "@/components/testimonials-section"
import Footer from "@/components/footer"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <Loading />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <Header />
      <AnimatedSection animation="fade-in">
        <HeroSection />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={200}>
        <AboutSection />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={300}>
        <ServicesSection />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={400}>
        <TechnologiesSection />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={500}>
        <ProjectsSection />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={600}>
        <GallerySection />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={700}>
        <TestimonialsSection />
      </AnimatedSection>
      <AnimatedSection animation="fade-up" delay={800}>
        <Footer />
      </AnimatedSection>
    </div>
  )
}
