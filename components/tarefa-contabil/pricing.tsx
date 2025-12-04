"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap, Crown } from "lucide-react"

const plans = [
  {
    name: "Starter",
    icon: Zap,
    price: "R$ 99",
    period: "/mês",
    description: "Perfeito para escritórios iniciantes",
    badge: null,
    color: "from-blue-500 to-cyan-500",
    clientLimit: "Até 100 clientes",
    features: [
      "Até 100 clientes",
      "Dashboard básico",
      "Gestão de tarefas",
      "Suporte por email",
      "1 usuário incluído",
      "Backup semanal",
    ],
    cta: "Começar Agora",
  },
  {
    name: "Professional",
    icon: Star,
    price: "R$ 199",
    period: "/mês",
    description: "Ideal para escritórios em crescimento",
    badge: "Mais Popular",
    color: "from-purple-500 to-pink-500",
    clientLimit: "Até 300 clientes",
    features: [
      "Até 300 clientes",
      "Dashboard avançado",
      "Robôs de automação",
      "Portal do cliente",
      "Até 5 usuários",
      "Suporte prioritário",
      "Backup diário",
      "Relatórios personalizados",
    ],
    cta: "Escolher Professional",
  },
  {
    name: "Business",
    icon: Crown,
    price: "R$ 299",
    period: "/mês",
    description: "Para escritórios de grande porte",
    badge: "Mais Completo",
    color: "from-orange-500 to-red-500",
    clientLimit: "Até 500 clientes",
    features: [
      "Até 500 clientes",
      "Dashboard premium",
      "IA avançada",
      "API personalizada",
      "Usuários ilimitados",
      "Suporte 24/7",
      "Backup em tempo real",
      "Consultoria mensal",
      "Treinamento da equipe",
    ],
    cta: "Escolher Business",
  },
]

export default function TarefaContabilPricing() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 mb-4">
            Planos e Preços
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Escolha o plano ideal para seu escritório</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Todos os planos incluem implementação gratuita, migração de dados e treinamento completo da equipe.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-2 ${
                plan.badge ? "ring-2 ring-cyan-500/50 scale-105" : ""
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2">
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <div className={`inline-flex p-3 rounded-full bg-gradient-to-r ${plan.color} w-fit mx-auto mb-4`}>
                  <plan.icon className="h-8 w-8 text-white" />
                </div>

                <CardTitle className="text-2xl font-bold text-white mb-2">{plan.name}</CardTitle>

                <p className="text-gray-400 mb-4">{plan.description}</p>

                <div className="flex items-baseline justify-center space-x-2 mb-2">
                  <span className={`text-4xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                    {plan.price}
                  </span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>

                <div className="text-cyan-400 font-semibold text-sm">{plan.clientLimit}</div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="h-5 w-5 text-cyan-400 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 text-white font-semibold py-3 rounded-lg transition-all duration-300`}
                  onClick={() => window.open("https://wa.me/553497900566", "_blank")}
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enterprise Plan */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl border border-slate-600">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full">
              <Crown className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Plano Enterprise</h3>
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto mb-6">
            <strong className="text-cyan-400">Mais de 500 clientes?</strong> Temos soluções personalizadas com preços
            especiais para grandes escritórios. Entre em contato para uma proposta sob medida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400 mb-1">500+</div>
              <div className="text-gray-400 text-sm">Clientes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400 mb-1">Negociável</div>
              <div className="text-gray-400 text-sm">Valor Personalizado</div>
            </div>
          </div>
          <Button
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold px-8 py-3 rounded-full mt-6"
            onClick={() => window.open("https://wa.me/553497900566", "_blank")}
          >
            Solicitar Proposta Personalizada
          </Button>
        </div>

        {/* Money Back Guarantee */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/20">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full">
              <Check className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Garantia de 30 Dias</h3>
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Teste o Tarefa Contábil por 30 dias. Se não ficar satisfeito, devolvemos 100% do seu investimento. Sem
            perguntas, sem complicações.
          </p>
        </div>

        {/* FAQ Preview */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-white mb-6">Dúvidas Frequentes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="text-left bg-slate-800/50 rounded-lg p-6 border border-slate-700">
              <h4 className="font-semibold text-white mb-2">Posso mudar de plano depois?</h4>
              <p className="text-gray-400 text-sm">
                Sim! Você pode fazer upgrade ou downgrade a qualquer momento, sem taxas adicionais.
              </p>
            </div>
            <div className="text-left bg-slate-800/50 rounded-lg p-6 border border-slate-700">
              <h4 className="font-semibold text-white mb-2">E se eu tiver mais de 500 clientes?</h4>
              <p className="text-gray-400 text-sm">
                Entre em contato conosco! Temos preços especiais e soluções personalizadas para grandes escritórios.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
