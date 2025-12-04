"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Shield, DollarSign, FileText, Zap, Users } from "lucide-react"

const benefits = [
  {
    icon: Clock,
    title: "Redução de 90% no Tempo",
    description: "Contratos assinados em minutos, não em semanas. Acelere seus negócios drasticamente.",
    metric: "-90%",
    color: "from-orange-500 to-yellow-500",
  },
  {
    icon: Shield,
    title: "100% Validade Jurídica",
    description: "Certificação ICP-Brasil garante total validade legal em qualquer tribunal do país.",
    metric: "100%",
    color: "from-red-500 to-orange-500",
  },
  {
    icon: DollarSign,
    title: "Economia de 80% em Custos",
    description: "Elimine impressões, correios, cartórios e deslocamentos. Reduza custos operacionais.",
    metric: "-80%",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: FileText,
    title: "Organização Total",
    description: "Todos os documentos organizados, seguros e acessíveis de qualquer lugar, a qualquer hora.",
    metric: "24/7",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Zap,
    title: "Processo em 3 Cliques",
    description: "Interface intuitiva permite assinatura rápida sem complicações ou treinamentos extensos.",
    metric: "3 cliques",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Users,
    title: "Satisfação de 99% dos Usuários",
    description: "Interface amigável e processo simples garantem alta satisfação de todos os signatários.",
    metric: "99%",
    color: "from-cyan-500 to-blue-500",
  },
]

export default function EndocBenefits() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-4 py-2 mb-4">
            Resultados Comprovados
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Transforme a forma como você assina contratos
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Mais de 1000 documentos já foram assinados com segurança total. Veja os benefícios que você pode alcançar.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${benefit.color}`}></div>

              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${benefit.color} flex-shrink-0`}>
                    <benefit.icon className="h-6 w-6 text-white" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-white text-lg group-hover:text-orange-400 transition-colors">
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

        {/* Comparison Section */}
        <div className="mt-16 bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl p-8 border border-slate-600">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">Antes vs Depois do EnDoc</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Veja a diferença que a assinatura digital faz no seu dia a dia:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Antes */}
            <div className="bg-red-500/10 rounded-lg p-6 border border-red-500/20">
              <h4 className="text-lg font-bold text-red-400 mb-4">❌ Processo Tradicional</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• 15-30 dias para assinatura</li>
                <li>• Custos com impressão e correio</li>
                <li>• Risco de perda de documentos</li>
                <li>• Necessidade de deslocamento</li>
                <li>• Processo burocrático</li>
              </ul>
            </div>

            {/* Depois */}
            <div className="bg-green-500/10 rounded-lg p-6 border border-green-500/20">
              <h4 className="text-lg font-bold text-green-400 mb-4">✅ Com o EnDoc</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• 5 minutos para assinatura</li>
                <li>• Zero custos operacionais</li>
                <li>• Documentos seguros na nuvem</li>
                <li>• Assine de qualquer lugar</li>
                <li>• Processo 100% digital</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
