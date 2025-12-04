"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play, CheckCircle, FileText, Shield, Zap } from "lucide-react"
import Image from "next/image"

export default function EndocHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-900 via-yellow-900 to-slate-900">
        <div className="absolute inset-0 bg-black/30"></div>
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-4 py-2 text-sm font-semibold">
              🏆 Certificação ICP-Brasil
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                EnDoc
              </span>
              <br />
              Assinatura Digital Inteligente
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
              A plataforma mais avançada para assinatura digital de contratos e documentos.
              <strong className="text-orange-400"> 100% juridicamente válida</strong> com certificação ICP-Brasil.
            </p>

            {/* Key Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 text-orange-400">
                <FileText className="h-5 w-5" />
                <span className="font-semibold">ICP-Brasil</span>
              </div>
              <div className="flex items-center space-x-3 text-orange-400">
                <Shield className="h-5 w-5" />
                <span className="font-semibold">Juridicamente Válido</span>
              </div>
              <div className="flex items-center space-x-3 text-orange-400">
                <Zap className="h-5 w-5" />
                <span className="font-semibold">Processo Ágil</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-orange-500/25 transition-all duration-300 group"
                onClick={() => window.open("https://wa.me/553497900566", "_blank")}
              >
                Testar Gratuitamente
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 group bg-transparent"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Ver Demo
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">1000+</div>
                <div className="text-gray-400 text-sm">Documentos Assinados</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">100%</div>
                <div className="text-gray-400 text-sm">Validade Jurídica</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">5min</div>
                <div className="text-gray-400 text-sm">Tempo Médio</div>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative">
            <div className="relative bg-slate-800/50 rounded-2xl p-4 border border-orange-500/20 shadow-2xl">
              <Image
                src="/images/endoc/dashboard-upload.png"
                alt="Dashboard EnDoc"
                width={600}
                height={400}
                className="w-full h-auto rounded-lg"
              />
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold animate-pulse">
                ✓ Certificado ICP
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 bg-slate-800/90 backdrop-blur-sm rounded-lg p-4 border border-orange-500/30 shadow-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-400" />
                <div>
                  <div className="text-white font-semibold">Documento</div>
                  <div className="text-gray-400 text-sm">Assinado</div>
                </div>
              </div>
            </div>

            <div className="absolute -right-8 bottom-8 bg-slate-800/90 backdrop-blur-sm rounded-lg p-4 border border-orange-500/30 shadow-lg">
              <div className="flex items-center space-x-3">
                <Shield className="h-6 w-6 text-orange-400" />
                <div>
                  <div className="text-white font-semibold">Certificado</div>
                  <div className="text-gray-400 text-sm">ICP-Brasil</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
