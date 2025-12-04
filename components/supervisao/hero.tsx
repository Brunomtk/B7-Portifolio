"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play, CheckCircle, Eye, Brain, Camera } from "lucide-react"
import Image from "next/image"

export default function SupervisaoHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-teal-900 to-slate-900">
        <div className="absolute inset-0 bg-black/30"></div>
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge className="bg-gradient-to-r from-indigo-500 to-teal-500 text-white px-4 py-2 text-sm font-semibold">
              🤖 IA com Visão Computacional
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              <span className="bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent">
                Supervisão
              </span>
              <br />
              Veja além do possível
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
              Sistema revolucionário de IA com visão computacional para automação de conferência. Identifique, conte e
              analise automaticamente através de{" "}
              <strong className="text-indigo-400">imagens e vídeos em tempo real</strong>.
            </p>

            {/* Key Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 text-indigo-400">
                <Eye className="h-5 w-5" />
                <span className="font-semibold">Visão IA</span>
              </div>
              <div className="flex items-center space-x-3 text-indigo-400">
                <Brain className="h-5 w-5" />
                <span className="font-semibold">Aprendizado Contínuo</span>
              </div>
              <div className="flex items-center space-x-3 text-indigo-400">
                <Camera className="h-5 w-5" />
                <span className="font-semibold">Tempo Real</span>
              </div>
            </div>

            {/* Use Cases */}
            <div className="bg-slate-800/50 rounded-lg p-6 border border-indigo-500/20">
              <h3 className="text-white font-semibold mb-4">Casos de Uso:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-indigo-400" />
                  <span>Contagem de gado</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-indigo-400" />
                  <span>Análise de produtos</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-indigo-400" />
                  <span>Classificação de café</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-indigo-400" />
                  <span>Controle de qualidade</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-indigo-500 to-teal-500 hover:from-indigo-600 hover:to-teal-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 group"
                onClick={() => window.open("https://wa.me/553497900566", "_blank")}
              >
                Solicitar Demo
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-indigo-500 text-indigo-400 hover:bg-indigo-500 hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 group bg-transparent"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Ver IA em Ação
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-400">99.8%</div>
                <div className="text-gray-400 text-sm">Precisão IA</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-400">24/7</div>
                <div className="text-gray-400 text-sm">Monitoramento</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-400">1000+</div>
                <div className="text-gray-400 text-sm">Objetos/min</div>
              </div>
            </div>
          </div>

          {/* Right Content - IA Visualization */}
          <div className="relative">
            <div className="relative bg-slate-800/50 rounded-2xl p-6 border border-indigo-500/20 shadow-2xl">
              <div className="w-full h-96 bg-white rounded-lg overflow-hidden">
                <Image
                  src="/images/supervisao/hero-image.jpeg"
                  alt="Supervisão com Inteligência Artificial - B7 Inovação"
                  width={600}
                  height={600}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold animate-pulse">
                ✓ IA Ativa
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 bg-slate-800/90 backdrop-blur-sm rounded-lg p-4 border border-indigo-500/30 shadow-lg">
              <div className="flex items-center space-x-3">
                <Brain className="h-6 w-6 text-indigo-400" />
                <div>
                  <div className="text-white font-semibold">127 Objetos</div>
                  <div className="text-gray-400 text-sm">Identificados</div>
                </div>
              </div>
            </div>

            <div className="absolute -right-8 bottom-8 bg-slate-800/90 backdrop-blur-sm rounded-lg p-4 border border-indigo-500/30 shadow-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-400" />
                <div>
                  <div className="text-white font-semibold">99.8%</div>
                  <div className="text-gray-400 text-sm">Precisão</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
