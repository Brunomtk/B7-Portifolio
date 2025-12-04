"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, Quote, TrendingUp, DollarSign, Users } from "lucide-react"

const testimonials = [
  {
    quote:
      "O Comerciou ERP transformou nosso restaurante! Aumentamos 45% nas vendas e reduzimos 30% no desperdício. O controle de estoque é perfeito e o fluxo de caixa ficou transparente.",
    author: "Felipe Nunes",
    position: "Proprietário",
    company: "Nunes Restaurante & Bar",
    initials: "FN",
    rating: 5,
    metrics: {
      icon: TrendingUp,
      value: "+45%",
      label: "Aumento nas Vendas",
    },
  },
  {
    quote:
      "Impressionante como conseguimos organizar nossos 3 pontos de venda. O dashboard nos dá visão completa do negócio e as integrações com delivery funcionam perfeitamente!",
    author: "Mariana Costa",
    position: "Gerente Geral",
    company: "Costa Food Network",
    initials: "MC",
    rating: 5,
    metrics: {
      icon: Users,
      value: "3 lojas",
      label: "Pontos Integrados",
    },
  },
  {
    quote:
      "Antes perdíamos muito dinheiro com falta de controle. Hoje sabemos exatamente nossa margem de lucro por produto. O ROI foi incrível - se pagou em 2 meses!",
    author: "Roberto Silva",
    position: "Sócio-Diretor",
    company: "Silva Distribuidora",
    initials: "RS",
    rating: 5,
    metrics: {
      icon: DollarSign,
      value: "2 meses",
      label: "Payback",
    },
  },
]

const businessTypes = ["Restaurantes", "Bares e Pubs", "Lanchonetes", "Distribuidoras", "Mercados", "Farmácias"]

export default function ComerciouTestimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Empresários que Cresceram Conosco</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Veja como estabelecimentos de diferentes segmentos estão multiplicando seus resultados com o Comerciou ERP.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-slate-800/50 border-slate-700 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10 group h-full"
            >
              <CardContent className="p-8 h-full flex flex-col">
                <div className="flex-1 space-y-6">
                  {/* Quote Icon and Rating */}
                  <div className="flex justify-between items-start">
                    <Quote className="h-8 w-8 text-green-400 opacity-50" />
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  {/* Quote Text */}
                  <blockquote className="text-gray-300 text-lg leading-relaxed italic group-hover:text-white transition-colors">
                    "{testimonial.quote}"
                  </blockquote>

                  {/* Metrics */}
                  <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg p-4 border border-green-500/20">
                    <div className="flex items-center space-x-3">
                      <testimonial.metrics.icon className="h-6 w-6 text-green-400" />
                      <div>
                        <div className="text-2xl font-bold text-green-400">{testimonial.metrics.value}</div>
                        <div className="text-gray-400 text-sm">{testimonial.metrics.label}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center space-x-4 pt-6 border-t border-slate-700 mt-6">
                  <Avatar className="h-12 w-12 bg-gradient-to-br from-green-500 to-emerald-500">
                    <AvatarFallback className="text-white font-semibold bg-transparent">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-white group-hover:text-green-400 transition-colors">
                      {testimonial.author}
                    </div>
                    <div className="text-gray-400 text-sm">{testimonial.position}</div>
                    <div className="text-green-400 text-sm font-medium">{testimonial.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Business Types */}
        <div className="text-center">
          <p className="text-gray-400 mb-8">Segmentos que confiam no Comerciou ERP:</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {businessTypes.map((business, index) => (
              <div key={index} className="text-gray-500 font-semibold text-lg">
                {business}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-green-400 mb-2">200+</div>
            <div className="text-gray-300">Estabelecimentos</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-400 mb-2">R$ 50M+</div>
            <div className="text-gray-300">Vendas Processadas</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-400 mb-2">96%</div>
            <div className="text-gray-300">Satisfação</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-400 mb-2">24/7</div>
            <div className="text-gray-300">Suporte</div>
          </div>
        </div>
      </div>
    </section>
  )
}
