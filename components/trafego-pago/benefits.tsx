"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Clock, DollarSign, Target, Zap, BarChart3 } from "lucide-react"

const benefits = [
  {
    icon: TrendingUp,
    title: "Aumento de 300% no ROI",
    description: "IA avançada otimiza automaticamente suas campanhas para maximizar o retorno sobre investimento.",
    metric: "+300%",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Clock,
    title: "Economia de 20 Horas por Semana",
    description: "Automação completa libera tempo para focar em estratégia e crescimento do negócio.",
    metric: "20h/sem",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: DollarSign,
    title: "Redução de 40% no CPA",
    description: "Otimização inteligente reduz drasticamente o custo por aquisição de clientes.",
    metric: "-40%",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Target,
    title: "Precisão de 95% no Targeting",
    description: "Segmentação avançada com IA garante que seus anúncios alcancem o público certo.",
    metric: "95%",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: BarChart3,
    title: "Relatórios 100% em Tempo Real",
    description: "Acompanhamento completo com métricas atualizadas instantaneamente.",
    metric: "100%",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Zap,
    title: "Setup em 24 Horas",
    description: "Implementação rápida com integração automática de todas as plataformas.",
    metric: "24h",
    color: "from-yellow-500 to-orange-500",
  },
]

export default function TrafegoPagoBenefits() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 mb-4">
            Resultados Comprovados
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Transforme seus anúncios em máquinas de conversão
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Mais de 500 campanhas ativas já estão gerando resultados extraordinários. Veja o que você pode alcançar.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${benefit.color}`}></div>

              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${benefit.color} flex-shrink-0`}>
                    <benefit.icon className="h-6 w-6 text-white" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-white text-lg group-hover:text-purple-400 transition-colors">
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

        {/* Performance Stats */}
        <div className="mt-16 bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl p-8 border border-slate-600">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">Performance Média dos Clientes</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Resultados médios alcançados nos primeiros 90 dias de uso da plataforma:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-purple-400 mb-2">R$ 250.000</div>
              <div className="text-gray-300 text-sm">Faturamento Médio Gerado</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-pink-400 mb-2">4.2x</div>
              <div className="text-gray-300 text-sm">ROI Médio</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-blue-400 mb-2">65%</div>
              <div className="text-gray-300 text-sm">Redução no CPA</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-green-400 mb-2">850%</div>
              <div className="text-gray-300 text-sm">Aumento em Conversões</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
