"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Clock, DollarSign, Users, Shield, Zap } from "lucide-react"

const benefits = [
  {
    icon: TrendingUp,
    title: "Aumento de 300% na Produtividade",
    description: "Automatize processos repetitivos e foque no que realmente importa: crescer seu negócio.",
    metric: "+300%",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Clock,
    title: "Economia de 40 Horas por Semana",
    description: "Robôs inteligentes trabalham 24/7, liberando sua equipe para atividades estratégicas.",
    metric: "40h/sem",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: DollarSign,
    title: "Redução de 60% nos Custos Operacionais",
    description: "Menos retrabalho, menos erros, mais eficiência = mais lucro para seu escritório.",
    metric: "-60%",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Users,
    title: "Satisfação de 98% dos Clientes",
    description: "Portal exclusivo e comunicação automatizada mantêm seus clientes sempre informados.",
    metric: "98%",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Shield,
    title: "100% Compliance LGPD",
    description: "Segurança total dos dados com criptografia avançada e backup automático.",
    metric: "100%",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Zap,
    title: "Implementação em 48 Horas",
    description: "Setup completo, migração de dados e treinamento da equipe em apenas 2 dias.",
    metric: "48h",
    color: "from-yellow-500 to-orange-500",
  },
]

export default function TarefaContabilBenefits() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 mb-4">
            Resultados Comprovados
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Transforme seu escritório em uma máquina de resultados
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Mais de 50 escritórios já revolucionaram seus processos com o Tarefa Contábil. Veja os resultados que você
            pode alcançar.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${benefit.color}`}></div>

              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${benefit.color} flex-shrink-0`}>
                    <benefit.icon className="h-6 w-6 text-white" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-white text-lg group-hover:text-cyan-400 transition-colors">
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
            <h3 className="text-2xl font-bold text-white mb-4">Calcule seu ROI</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Com base na média dos nossos clientes, veja quanto você pode economizar:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-cyan-400 mb-2">R$ 15.000</div>
              <div className="text-gray-300 text-sm">Economia Mensal Média</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-green-400 mb-2">R$ 180.000</div>
              <div className="text-gray-300 text-sm">Economia Anual</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-purple-400 mb-2">3 meses</div>
              <div className="text-gray-300 text-sm">Payback do Investimento</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-3xl font-bold text-orange-400 mb-2">450%</div>
              <div className="text-gray-300 text-sm">ROI em 12 meses</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
