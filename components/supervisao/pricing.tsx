"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap, Crown } from "lucide-react"

const plans = [
  {
    name: "Básico",
    icon: Zap,
    price: "R$ 1.497",
    period: "/mês",
    description: "Ideal para pequenas operações",
    badge: null,
    color: "from-blue-500 to-cyan-500",
    features: [
      "Até 2 câmeras",
      "IA pré-treinada",
      "Análise básica",
      "Relatórios mensais",
      "Suporte por email",
      "Dashboard web",
    ],
    cta: "Começar Agora",
  },
  {
    name: "Profissional",
    icon: Star,
    price: "R$ 2.997",
    period: "/mês",
    description: "Perfeito para operações médias",
    badge: "Mais Popular",
    color: "from-indigo-500 to-teal-500",
    features: [
      "Até 10 câmeras",
      "IA personalizada",
      "Análise avançada",
      "Relatórios em tempo real",
      "Alertas automáticos",
      "Suporte prioritário",
      "App mobile",
      "Treinamento incluído",
    ],
    cta: "Escolher Profissional",
  },
  {
    name: "Enterprise",
    icon: Crown,
    price: "R$ 5.997",
    period: "/mês",
    description: "Para grandes operações e múltiplos locais",
    badge: "Mais Completo",
    color: "from-purple-500 to-pink-500",
    features: [
      "Câmeras ilimitadas",
      "IA ultra personalizada",
      "Análise preditiva",
      "Dashboard executivo",
      "Integração customizada",
      "Suporte 24/7",
      "Gerente dedicado",
      "Consultoria especializada",
      "SLA garantido",
    ],
    cta: "Falar com Especialista",
  },
]

export default function SupervisaoPricing() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-indigo-500 to-teal-500 text-white px-4 py-2 mb-4">
            Planos e Investimento
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Escolha o plano ideal para sua operação</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Todos os planos incluem setup gratuito, treinamento personalizado da IA, implementação completa e suporte
            técnico especializado.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative bg-slate-800/50 border-slate-700 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-2 ${
                plan.badge ? "ring-2 ring-indigo-500/50 scale-105" : ""
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-indigo-500 to-teal-500 text-white px-4 py-2">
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
                      <Check className="h-5 w-5 text-indigo-400 flex-shrink-0" />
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

        {/* Custom Solutions */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-indigo-500/10 to-teal-500/10 rounded-2xl border border-indigo-500/20">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-indigo-500 to-teal-500 rounded-full">
              <Check className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Soluções Personalizadas</h3>
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto mb-6">
            Precisa de algo específico? Desenvolvemos soluções de IA personalizadas para casos únicos. Treinamento
            especializado para qualquer tipo de objeto ou processo.
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-indigo-500 to-teal-500 hover:from-indigo-600 hover:to-teal-600 text-white font-semibold px-8 py-3 rounded-full"
            onClick={() => window.open("https://wa.me/553497900566", "_blank")}
          >
            Solicitar Orçamento Personalizado
          </Button>
        </div>

        {/* ROI Guarantee */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/20">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full">
              <Check className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Garantia de Precisão</h3>
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Garantimos precisão mínima de 95% na detecção ou devolvemos 100% do investimento. Nossa IA é treinada
            especificamente para seu caso de uso.
          </p>
        </div>

        {/* FAQ Preview */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-white mb-6">Perguntas Frequentes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="text-left bg-slate-800/50 rounded-lg p-6 border border-slate-700">
              <h4 className="font-semibold text-white mb-2">Quanto tempo leva para treinar a IA?</h4>
              <p className="text-gray-400 text-sm">
                Depende da complexidade, mas geralmente entre 2-7 dias para casos específicos.
              </p>
            </div>
            <div className="text-left bg-slate-800/50 rounded-lg p-6 border border-slate-700">
              <h4 className="font-semibold text-white mb-2">Funciona com câmeras existentes?</h4>
              <p className="text-gray-400 text-sm">
                Sim! Integramos com a maioria das câmeras IP existentes no mercado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
