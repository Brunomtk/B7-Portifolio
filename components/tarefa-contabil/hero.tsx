"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play, CheckCircle, Zap, Shield, BarChart3 } from "lucide-react"
import Image from "next/image"

export default function TarefaContabilHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-cyan-900 to-slate-900">
        <div className="absolute inset-0 bg-black/30"></div>
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 text-sm font-semibold">
              🚀 Sistema Líder em Automação Contábil
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Tarefa Contábil
              </span>
              <br />
              Automatize seu escritório
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
              O sistema mais completo para escritórios de contabilidade. Automatize processos, gerencie clientes,
              controle tarefas e aumente sua produtividade em até <strong className="text-cyan-400">300%</strong>.
            </p>

            {/* Key Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 text-cyan-400">
                <Zap className="h-5 w-5" />
                <span className="font-semibold">Robôs Inteligentes</span>
              </div>
              <div className="flex items-center space-x-3 text-cyan-400">
                <Shield className="h-5 w-5" />
                <span className="font-semibold">100% Seguro</span>
              </div>
              <div className="flex items-center space-x-3 text-cyan-400">
                <BarChart3 className="h-5 w-5" />
                <span className="font-semibold">Dashboards Inteligentes</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 group"
                onClick={() => window.open("https://wa.me/553497900566", "_blank")}
              >
                Solicitar Demonstração
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 group bg-transparent"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Ver Vídeo Demo
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">50+</div>
                <div className="text-gray-400 text-sm">Escritórios Ativos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">10k+</div>
                <div className="text-gray-400 text-sm">Tarefas Automatizadas</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">99.9%</div>
                <div className="text-gray-400 text-sm">Uptime</div>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative">
            <div className="relative bg-slate-800/50 rounded-2xl p-4 border border-cyan-500/20 shadow-2xl">
              <Image
                src="/images/tarefa-contabil/dashboard.png"
                alt="Dashboard Tarefa Contábil"
                width={600}
                height={400}
                className="w-full h-auto rounded-lg"
              />
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold animate-pulse">
                ✓ Online Agora
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 bg-slate-800/90 backdrop-blur-sm rounded-lg p-4 border border-cyan-500/30 shadow-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-400" />
                <div>
                  <div className="text-white font-semibold">9 Tarefas</div>
                  <div className="text-gray-400 text-sm">Em Andamento</div>
                </div>
              </div>
            </div>

            <div className="absolute -right-8 bottom-8 bg-slate-800/90 backdrop-blur-sm rounded-lg p-4 border border-cyan-500/30 shadow-lg">
              <div className="flex items-center space-x-3">
                <Zap className="h-6 w-6 text-cyan-400" />
                <div>
                  <div className="text-white font-semibold">Robô Ativo</div>
                  <div className="text-gray-400 text-sm">Processando</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
