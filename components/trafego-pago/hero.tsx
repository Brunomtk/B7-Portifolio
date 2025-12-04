"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play, CheckCircle, Target, TrendingUp, BarChart3 } from "lucide-react"
import Image from "next/image"

export default function TrafegoPagoHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-900 to-slate-900">
        <div className="absolute inset-0 bg-black/30"></div>
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 text-sm font-semibold">
              🎯 Gestão Completa de Tráfego Pago
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Tráfego Pago
              </span>
              <br />
              Maximize seu ROI
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
              Serviço completo de gestão de campanhas de tráfego pago. Criamos artes estáticas, otimizamos campanhas e
              <strong className="text-purple-400"> aumentamos seu ROI em até 300%</strong> com estratégias avançadas.
            </p>

            {/* Key Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 text-purple-400">
                <Target className="h-5 w-5" />
                <span className="font-semibold">Gestão Especializada</span>
              </div>
              <div className="flex items-center space-x-3 text-purple-400">
                <TrendingUp className="h-5 w-5" />
                <span className="font-semibold">ROI Maximizado</span>
              </div>
              <div className="flex items-center space-x-3 text-purple-400">
                <BarChart3 className="h-5 w-5" />
                <span className="font-semibold">Artes Estáticas</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-purple-500/25 transition-all duration-300 group"
                onClick={() => window.open("https://wa.me/553497900566", "_blank")}
              >
                Começar Agora
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 group bg-transparent"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Ver Resultados
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">500+</div>
                <div className="text-gray-400 text-sm">Campanhas Gerenciadas</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">R$ 10M+</div>
                <div className="text-gray-400 text-sm">Investimento Gerenciado</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">300%</div>
                <div className="text-gray-400 text-sm">ROI Médio</div>
              </div>
            </div>
          </div>

          {/* Right Content - Service Visualization */}
          <div className="relative">
            <div className="relative bg-slate-800/50 rounded-2xl p-6 border border-purple-500/20 shadow-2xl">
              <div className="w-full h-96 bg-white rounded-lg overflow-hidden">
                <Image
                  src="/images/trafego-pago/hero-image.jpeg"
                  alt="Gestão de Tráfego Pago - B7 Inovação"
                  width={600}
                  height={600}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold animate-pulse">
                ✓ Campanhas Ativas
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 bg-slate-800/90 backdrop-blur-sm rounded-lg p-4 border border-purple-500/30 shadow-lg">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-6 w-6 text-purple-400" />
                <div>
                  <div className="text-white font-semibold">+250%</div>
                  <div className="text-gray-400 text-sm">ROI Médio</div>
                </div>
              </div>
            </div>

            <div className="absolute -right-8 bottom-8 bg-slate-800/90 backdrop-blur-sm rounded-lg p-4 border border-purple-500/30 shadow-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-400" />
                <div>
                  <div className="text-white font-semibold">24/7</div>
                  <div className="text-gray-400 text-sm">Monitoramento</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
