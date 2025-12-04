"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, Quote, TrendingUp, DollarSign } from "lucide-react"

const testimonials = [
  {
    quote:
      "A plataforma de tráfego pago da B7 revolucionou nossos resultados! Aumentamos o ROI em 400% e reduzimos o CPA em 60%. A IA realmente funciona!",
    author: "Carlos Mendes",
    position: "Diretor de Marketing",
    company: "TechStart Solutions",
    initials: "CM",
    rating: 5,
    metrics: {
      icon: TrendingUp,
      value: "+400%",
      label: "ROI",
    },
  },
  {
    quote:
      "Impressionante como conseguimos escalar nossas campanhas sem perder eficiência. A automação nos economiza 25 horas por semana e os resultados são consistentes.",
    author: "Marina Santos",
    position: "Head de Performance",
    company: "E-commerce Plus",
    initials: "MS",
    rating: 5,
    metrics: {
      icon: DollarSign,
      value: "R$ 500k",
      label: "Faturamento Mensal",
    },
  },
  {
    quote:
      "O controle automático de produtos no nosso mercado é fantástico. Reduzimos perdas em 70% e o sistema detecta tudo em tempo real. ROI foi alcançado em apenas 4 meses!",
    author: "Carlos Mendes",
    position: "Diretor Operacional",
    company: "SuperMercado Central",
    initials: "CM",
    rating: 5,
    metrics: {
      icon: DollarSign,
      value: "-70%",
      label: "Redução de Perdas",
    },
  },
]

const clientTypes = ["E-commerce", "SaaS", "Agências", "Infoprodutos", "Serviços", "B2B"]

export default function TrafegoPagoTestimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Clientes que Multiplicaram Resultados</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Veja como empresas de diferentes segmentos estão alcançando resultados extraordinários com nossa plataforma
            de tráfego pago.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-slate-800/50 border-slate-700 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 group h-full"
            >
              <CardContent className="p-8 h-full flex flex-col">
                <div className="flex-1 space-y-6">
                  {/* Quote Icon and Rating */}
                  <div className="flex justify-between items-start">
                    <Quote className="h-8 w-8 text-purple-400 opacity-50" />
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
                  <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg p-4 border border-purple-500/20">
                    <div className="flex items-center space-x-3">
                      <testimonial.metrics.icon className="h-6 w-6 text-purple-400" />
                      <div>
                        <div className="text-2xl font-bold text-purple-400">{testimonial.metrics.value}</div>
                        <div className="text-gray-400 text-sm">{testimonial.metrics.label}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center space-x-4 pt-6 border-t border-slate-700 mt-6">
                  <Avatar className="h-12 w-12 bg-gradient-to-br from-purple-500 to-pink-500">
                    <AvatarFallback className="text-white font-semibold bg-transparent">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-white group-hover:text-purple-400 transition-colors">
                      {testimonial.author}
                    </div>
                    <div className="text-gray-400 text-sm">{testimonial.position}</div>
                    <div className="text-purple-400 text-sm font-medium">{testimonial.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Client Types */}
        <div className="text-center">
          <p className="text-gray-400 mb-8">Segmentos que confiam na nossa plataforma:</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {clientTypes.map((client, index) => (
              <div key={index} className="text-gray-500 font-semibold text-lg">
                {client}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">500+</div>
            <div className="text-gray-300">Campanhas Ativas</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">R$ 10M+</div>
            <div className="text-gray-300">Investimento Gerenciado</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">97%</div>
            <div className="text-gray-300">Satisfação</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">24/7</div>
            <div className="text-gray-300">Monitoramento IA</div>
          </div>
        </div>
      </div>
    </section>
  )
}
