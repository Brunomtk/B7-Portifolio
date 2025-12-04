"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Target, BarChart3, Zap, Palette, Shield, Smartphone, CheckCircle } from "lucide-react"

const features = [
  {
    icon: Target,
    title: "Gestão Especializada",
    description: "Gerenciamos suas campanhas com estratégias avançadas",
    details: [
      "Otimização contínua de campanhas",
      "Segmentação inteligente de público",
      "Ajuste de orçamento estratégico",
      "Análise de performance detalhada",
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Palette,
    title: "Criação de Artes Estáticas",
    description: "Desenvolvemos artes que convertem e engajam",
    details: ["Artes para feed", "Stories personalizados", "Banners para anúncios", "Peças para campanhas"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: BarChart3,
    title: "Relatórios Detalhados",
    description: "Acompanhe seus resultados com transparência total",
    details: ["ROI em tempo real", "Análise de conversões", "Métricas de engajamento", "Relatórios personalizados"],
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Zap,
    title: "Otimização Contínua",
    description: "Melhoramos constantemente suas campanhas",
    details: ["Testes A/B de anúncios", "Ajustes de targeting", "Otimização de lances", "Análise de concorrência"],
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Shield,
    title: "Gestão Multi-Plataforma",
    description: "Gerenciamos suas campanhas em todas as plataformas",
    details: ["Google Ads completo", "Facebook e Instagram Ads", "LinkedIn Ads para B2B", "TikTok Ads estratégico"],
    color: "from-red-500 to-pink-500",
  },
  {
    icon: Smartphone,
    title: "Acompanhamento em Tempo Real",
    description: "Monitore seus resultados de qualquer lugar",
    details: ["Relatórios via WhatsApp", "Métricas atualizadas", "Alertas de performance", "Comunicação transparente"],
    color: "from-cyan-500 to-blue-500",
  },
]

export default function TrafegoPagoFeatures() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 mb-4">
            Serviço Completo
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Gestão completa do seu tráfego pago</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Oferecemos um serviço completo de gestão de tráfego pago, desde a criação de artes até a otimização avançada
            de campanhas.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-2"
            >
              <CardHeader className="pb-4">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} w-fit mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                  {feature.title}
                </CardTitle>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{feature.description}</p>
              </CardHeader>

              <CardContent>
                <ul className="space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center space-x-3 text-gray-300">
                      <CheckCircle className="h-4 w-4 text-purple-400 flex-shrink-0" />
                      <span className="text-sm">{detail}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Service Approach */}
        <div className="mt-16 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl p-8 border border-purple-500/20">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">Nossa Metodologia</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">Processo estruturado para maximizar seus resultados</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-purple-400 font-semibold">1. Análise</div>
              <div className="text-gray-400 text-sm">Estudo do negócio e concorrência</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-purple-400 font-semibold">2. Estratégia</div>
              <div className="text-gray-400 text-sm">Definição de público e objetivos</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-purple-400 font-semibold">3. Execução</div>
              <div className="text-gray-400 text-sm">Criação de artes e campanhas</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-purple-400 font-semibold">4. Otimização</div>
              <div className="text-gray-400 text-sm">Monitoramento e melhorias</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
