"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Eye, Clock, DollarSign, Target, Zap, BarChart3 } from "lucide-react"

const benefits = [
  {
    icon: Eye,
    title: "Precisão de 99.8% na Detecção",
    description: "IA treinada com milhões de imagens garante identificação quase perfeita de objetos e padrões.",
    metric: "99.8%",
    color: "from-indigo-500 to-teal-500",
  },
  {
    icon: Clock,
    title: "Redução de 95% no Tempo",
    description: "Automação completa elimina processos manuais de conferência e contagem.",
    metric: "-95%",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: DollarSign,
    title: "Economia de 80% em Custos",
    description: "Redução drástica de mão de obra e eliminação de erros humanos.",
    metric: "-80%",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Target,
    title: "Monitoramento 24/7",
    description: "Sistema funciona ininterruptamente sem necessidade de supervisão humana.",
    metric: "24/7",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: BarChart3,
    title: "Análise de 1000+ Objetos/min",
    description: "Capacidade de processamento em massa para grandes volumes.",
    metric: "1000+/min",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Zap,
    title: "Implementação em 48 Horas",
    description: "Setup rápido com treinamento personalizado da IA para seu caso específico.",
    metric: "48h",
    color: "from-yellow-500 to-orange-500",
  },
]

export default function SupervisaoBenefits() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-indigo-500 to-teal-500 text-white px-4 py-2 mb-4">
            Resultados Comprovados
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Transforme conferência manual em automação inteligente
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Empresas de diferentes setores já estão revolucionando seus processos com nossa IA. Veja os resultados que
            você pode alcançar.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${benefit.color}`}></div>

              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${benefit.color} flex-shrink-0`}>
                    <benefit.icon className="h-6 w-6 text-white" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-white text-lg group-hover:text-indigo-400 transition-colors">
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

        {/* ROI Calculator */}
        <div className="mt-16 bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl p-8 border border-slate-600">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">Impacto Real nos Negócios</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Resultados médios alcançados pelos nossos clientes nos primeiros 6 meses:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-indigo-400 mb-2">R$ 180.000</div>
              <div className="text-gray-300 text-sm">Economia Anual Média</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-teal-400 mb-2">450%</div>
              <div className="text-gray-300 text-sm">ROI em 12 meses</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-blue-400 mb-2">3 meses</div>
              <div className="text-gray-300 text-sm">Payback Médio</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-green-400 mb-2">Zero</div>
              <div className="text-gray-300 text-sm">Erros de Contagem</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
