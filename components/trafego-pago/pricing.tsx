"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap, Crown, Palette } from "lucide-react"

const plans = [
  {
    name: "Básico",
    icon: Zap,
    price: "R$ 600",
    period: "/mês",
    description: "Ideal para começar com tráfego pago",
    badge: null,
    color: "from-blue-500 to-cyan-500",
    features: [
      "1 Serviço de tráfego pago",
      "Gestão completa de campanhas",
      "Otimização contínua",
      "Relatórios mensais",
      "Suporte por WhatsApp",
      "Configuração inicial incluída",
    ],
    cta: "Começar Agora",
  },
  {
    name: "Básico + Arte",
    icon: Palette,
    price: "R$ 800",
    period: "/mês",
    description: "Tráfego pago + criação de artes",
    badge: "Mais Procurado",
    color: "from-green-500 to-emerald-500",
    features: [
      "1 Serviço de tráfego pago",
      "1 Arte estática por semana",
      "Gestão completa de campanhas",
      "Otimização contínua",
      "Relatórios semanais",
      "Suporte prioritário",
      "Criação de artes personalizadas",
    ],
    cta: "Escolher Básico + Arte",
  },
  {
    name: "Profissional",
    icon: Star,
    price: "R$ 1.000",
    period: "/mês",
    description: "Perfeito para escalar resultados",
    badge: "Recomendado",
    color: "from-purple-500 to-pink-500",
    features: [
      "1 Serviço de tráfego pago",
      "2 Artes estáticas por semana",
      "Gestão avançada de campanhas",
      "Otimização com IA",
      "Relatórios detalhados",
      "Suporte prioritário",
      "Testes A/B de criativos",
      "Consultoria estratégica",
    ],
    cta: "Escolher Profissional",
  },
  {
    name: "Duplo",
    icon: Crown,
    price: "R$ 1.200",
    period: "/mês",
    description: "Dois serviços para máximo alcance",
    badge: null,
    color: "from-orange-500 to-red-500",
    features: [
      "2 Serviços de tráfego pago",
      "Gestão completa de campanhas",
      "Otimização cross-platform",
      "Relatórios unificados",
      "Suporte especializado",
      "Estratégia multi-canal",
      "Análise de performance",
    ],
    cta: "Escolher Duplo",
  },
  {
    name: "Premium",
    icon: Crown,
    price: "R$ 1.600",
    period: "/mês",
    description: "Solução completa para grandes resultados",
    badge: "Mais Completo",
    color: "from-gradient-to-r from-purple-600 to-pink-600",
    features: [
      "2 Serviços de tráfego pago",
      "2 Artes estáticas por semana",
      "Gestão premium de campanhas",
      "Otimização avançada com IA",
      "Relatórios executivos",
      "Suporte 24/7",
      "Consultoria estratégica semanal",
      "Análise de concorrência",
      "Testes A/B avançados",
    ],
    cta: "Escolher Premium",
  },
]

export default function TrafegoPagoPricing() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 mb-4">
            Planos e Investimento
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Escolha o plano ideal para seu negócio</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Todos os planos incluem setup gratuito, configuração de campanhas, treinamento e suporte técnico
            especializado.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-8xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative bg-slate-800/50 border-slate-700 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-2 ${
                plan.badge ? "ring-2 ring-purple-500/50 scale-105" : ""
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 text-xs">
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <div className={`inline-flex p-2 rounded-full bg-gradient-to-r ${plan.color} w-fit mx-auto mb-3`}>
                  <plan.icon className="h-6 w-6 text-white" />
                </div>

                <CardTitle className="text-lg font-bold text-white mb-2">{plan.name}</CardTitle>

                <p className="text-gray-400 mb-3 text-sm">{plan.description}</p>

                <div className="flex items-baseline justify-center space-x-1 mb-2">
                  <span className={`text-2xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                    {plan.price}
                  </span>
                  <span className="text-gray-400 text-sm">{plan.period}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Features List */}
                <ul className="space-y-2">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-2">
                      <Check className="h-3 w-3 text-purple-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-xs leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 text-white font-semibold py-2 rounded-lg transition-all duration-300 text-xs`}
                  onClick={() => window.open("https://wa.me/553497900566", "_blank")}
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Service Explanation */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/20">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full">
              <Palette className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">O que está incluído</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="text-left bg-slate-800/50 rounded-lg p-6 border border-slate-700">
              <h4 className="font-semibold text-white mb-2 flex items-center">
                <Zap className="h-4 w-4 text-purple-400 mr-2" />
                Gestão de Tráfego Pago
              </h4>
              <p className="text-gray-400 text-sm">
                Configuração, otimização e monitoramento completo das suas campanhas nos principais canais (Google Ads,
                Meta Ads, etc.)
              </p>
            </div>
            <div className="text-left bg-slate-800/50 rounded-lg p-6 border border-slate-700">
              <h4 className="font-semibold text-white mb-2 flex items-center">
                <Palette className="h-4 w-4 text-purple-400 mr-2" />
                Criação de Artes Estáticas
              </h4>
              <p className="text-gray-400 text-sm">
                Desenvolvimento de artes personalizadas para suas campanhas: banners, posts para feed, stories e peças
                promocionais.
              </p>
            </div>
          </div>
        </div>

        {/* Free Trial */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/20">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full">
              <Check className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Primeira Semana Grátis</h3>
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto mb-6">
            Experimente nosso serviço por 7 dias sem compromisso. Configure suas primeiras campanhas e comprove a
            qualidade da nossa gestão.
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-8 py-3 rounded-full"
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
              <h4 className="font-semibold text-white mb-2">Posso escolher as plataformas?</h4>
              <p className="text-gray-400 text-sm">
                Sim! Você pode escolher entre Google Ads, Meta Ads (Facebook/Instagram), LinkedIn, TikTok e outros
                canais.
              </p>
            </div>
            <div className="text-left bg-slate-800/50 rounded-lg p-6 border border-slate-700">
              <h4 className="font-semibold text-white mb-2">Como funcionam as artes semanais?</h4>
              <p className="text-gray-400 text-sm">
                Criamos artes estáticas personalizadas para suas campanhas, entregues semanalmente conforme seu plano.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
