"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play, CheckCircle, TrendingUp, DollarSign, BarChart3 } from "lucide-react"
import Image from "next/image"

export default function ComerciouHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-emerald-900 to-slate-900">
        <div className="absolute inset-0 bg-black/30"></div>
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 text-sm font-semibold">
              💰 ERP Completo para Comércios
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                Comerciou ERP
              </span>
              <br />
              Venda mais, lucre mais
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
              O sistema ERP mais completo para restaurantes, bares e comércios. Controle total de vendas, estoque,
              financeiro e clientes. <strong className="text-green-400">Aumente suas vendas em até 40%</strong>.
            </p>

            {/* Key Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 text-green-400">
                <TrendingUp className="h-5 w-5" />
                <span className="font-semibold">Vendas Inteligentes</span>
              </div>
              <div className="flex items-center space-x-3 text-green-400">
                <DollarSign className="h-5 w-5" />
                <span className="font-semibold">Fluxo de Caixa</span>
              </div>
              <div className="flex items-center space-x-3 text-green-400">
                <BarChart3 className="h-5 w-5" />
                <span className="font-semibold">Relatórios Avançados</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-green-500/25 transition-all duration-300 group"
                onClick={() => window.open("https://wa.me/553497900566", "_blank")}
              >
                Começar Teste Grátis
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 group bg-transparent"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Ver Sistema Funcionando
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">200+</div>
                <div className="text-gray-400 text-sm">Estabelecimentos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">R$ 50M+</div>
                <div className="text-gray-400 text-sm">Vendas Processadas</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">40%</div>
                <div className="text-gray-400 text-sm">Aumento Médio</div>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative">
            <div className="relative bg-slate-800/50 rounded-2xl p-4 border border-green-500/20 shadow-2xl">
              <Image
                src="/images/comerciou/dashboard.png"
                alt="Dashboard Comerciou ERP"
                width={600}
                height={400}
                className="w-full h-auto rounded-lg"
              />
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold animate-pulse">
                ✓ Vendas em Tempo Real
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 bg-slate-800/90 backdrop-blur-sm rounded-lg p-4 border border-green-500/30 shadow-lg">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-6 w-6 text-green-400" />
                <div>
                  <div className="text-white font-semibold">R$ 12.450</div>
                  <div className="text-gray-400 text-sm">Vendas Hoje</div>
                </div>
              </div>
            </div>

            <div className="absolute -right-8 bottom-8 bg-slate-800/90 backdrop-blur-sm rounded-lg p-4 border border-green-500/30 shadow-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-400" />
                <div>
                  <div className="text-white font-semibold">156 Pedidos</div>
                  <div className="text-gray-400 text-sm">Este Mês</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
