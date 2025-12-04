"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap, Crown } from "lucide-react"

const plans = [
  {
    name: "Essencial",
    icon: Zap,
    price: "R$ 197",
    period: "/mês",
    description: "Perfeito para pequenos comércios",
    badge: null,
    color: "from-blue-500 to-cyan-500",
    features: [
      "PDV completo",
      "Controle de estoque básico",
      "Fluxo de caixa",
      "Até 1.000 produtos",
      "1 usuário incluído",
      "Suporte por email",
      "Relatórios básicos",
    ],
    cta: "Começar Agora",
  },
  {
    name: "Profissional",
    icon: Star,
    price: "R$ 397",
    period: "/mês",
    description: "Ideal para restaurantes e bares",
    badge: "Mais Vendido",
    color: "from-green-500 to-emerald-500",
    features: [
      "Tudo do Essencial",
      "Controle de mesas",
      "Integração delivery",
      "Produtos ilimitados",
      "Até 5 usuários",
      "CRM integrado",
      "Relatórios avançados",
      "App mobile",
      "Suporte prioritário",
    ],
    cta: "Escolher Profissional",
  },
  {
    name: "Enterprise",
    icon: Crown,
    price: "R$ 697",
    period: "/mês",
    description: "Para redes e grandes estabelecimentos",
    badge: "Mais Completo",
    color: "from-purple-500 to-pink-500",
    features: [
      "Tudo do Profissional",
      "Multi-lojas ilimitadas",
      "Dashboard executivo",
      "API personalizada",
      "Usuários ilimitados",
      "Integrações avançadas",
      "Consultoria mensal",
      "Suporte 24/7",
      "Treinamento presencial",
    ],
    cta: "Falar com Especialista",
  },
]

export default function ComerciouPricing() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 mb-4">
            Planos e Investimento
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Escolha o plano ideal para seu estabelecimento
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Todos os planos incluem setup gratuito, migração de dados, treinamento da equipe e suporte técnico.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative bg-slate-800/50 border-slate-700 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-2 ${
                plan.badge ? "ring-2 ring-green-500/50 scale-105" : ""
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2">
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

                <div className="flex items-baseline justify-center space-x-2">
                  <span className={`text-4xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                    {plan.price}
                  </span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="h-5 w-5 text-green-400 flex-shrink-0" />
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

        {/* Free Trial */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/20">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full">
              <Check className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Teste Grátis por 15 Dias</h3>
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto mb-6">
            Experimente o Comerciou ERP por 15 dias sem compromisso. Veja na prática como o sistema pode aumentar suas
            vendas e lucros.
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold px-8 py-3 rounded-full"
            onClick={() => window.open("https://wa.me/553497900566", "_blank")}
          >
            Começar Teste Grátis
          </Button>
        </div>

        {/* FAQ Preview */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-white mb-6">Perguntas Frequentes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="text-left bg-slate-800/50 rounded-lg p-6 border border-slate-700">
              <h4 className="font-semibold text-white mb-2">Funciona para delivery?</h4>
              <p className="text-gray-400 text-sm">
                Sim! Integramos com iFood, Uber Eats e outras plataformas automaticamente.
              </p>
            </div>
            <div className="text-left bg-slate-800/50 rounded-lg p-6 border border-slate-700">
              <h4 className="font-semibold text-white mb-2">Posso usar em várias lojas?</h4>
              <p className="text-gray-400 text-sm">
                No plano Enterprise você pode conectar quantas lojas quiser com dashboard unificado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
