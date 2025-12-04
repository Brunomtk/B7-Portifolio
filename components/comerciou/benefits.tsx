"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Clock, DollarSign, Users, Target, Zap } from "lucide-react"

const benefits = [
  {
    icon: TrendingUp,
    title: "Aumento de 40% nas Vendas",
    description: "Sistema inteligente que identifica oportunidades e otimiza o processo de vendas.",
    metric: "+40%",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: DollarSign,
    title: "Redução de 35% nos Custos",
    description: "Controle preciso de estoque e despesas elimina desperdícios e otimiza compras.",
    metric: "-35%",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Clock,
    title: "Economia de 25 Horas por Semana",
    description: "Automação de processos libera tempo para focar no atendimento e crescimento.",
    metric: "25h/sem",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Users,
    title: "95% de Satisfação dos Clientes",
    description: "Atendimento mais rápido e eficiente com histórico completo de cada cliente.",
    metric: "95%",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Target,
    title: "Precisão de 99% no Estoque",
    description: "Controle em tempo real elimina rupturas e produtos vencidos.",
    metric: "99%",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Zap,
    title: "Setup em 24 Horas",
    description: "Implementação rápida com migração de dados e treinamento inclusos.",
    metric: "24h",
    color: "from-yellow-500 to-orange-500",
  },
]

export default function ComerciouBenefits() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 mb-4">
            Resultados Reais
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Transforme seu comércio em uma máquina de vendas
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Mais de 200 estabelecimentos já revolucionaram suas vendas com o Comerciou ERP. Veja os resultados que você
            pode alcançar.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${benefit.color}`}></div>

              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${benefit.color} flex-shrink-0`}>
                    <benefit.icon className="h-6 w-6 text-white" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-white text-lg group-hover:text-green-400 transition-colors">
                        {benefit.title}
                      </h3>
                      <span
                        className={`text-2xl font-bold bg-gradient-to-r ${benefit.color} bg-clip-text text-transparent`}
                      >
                        {benefit.metric}
                      </span>
                    </div>

                    <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Success Stories Numbers */}
        <div className="mt-16 bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl p-8 border border-slate-600">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">Números que Impressionam</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Resultados médios dos nossos clientes nos primeiros 6 meses:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-green-400 mb-2">R$ 85.000</div>
              <div className="text-gray-300 text-sm">Aumento Médio de Faturamento</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-blue-400 mb-2">R$ 25.000</div>
              <div className="text-gray-300 text-sm">Economia em Custos</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-purple-400 mb-2">2 meses</div>
              <div className="text-gray-300 text-sm">Retorno do Investimento</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-orange-400 mb-2">350%</div>
              <div className="text-gray-300 text-sm">ROI em 12 meses</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
