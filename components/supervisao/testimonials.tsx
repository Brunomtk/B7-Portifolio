"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, Quote, Eye, DollarSign, Clock } from "lucide-react"

const testimonials = [
  {
    quote:
      "O Supervisão revolucionou nossa fazenda! A contagem automática de gado eliminou 100% dos erros humanos e economizamos 40 horas por semana. A precisão da IA é impressionante!",
    author: "João Silva",
    position: "Proprietário Rural",
    company: "Fazenda Santa Clara",
    initials: "JS",
    rating: 5,
    metrics: {
      icon: Eye,
      value: "100%",
      label: "Precisão na Contagem",
    },
  },
  {
    quote:
      "Incrível como a IA consegue classificar nossos grãos de café por qualidade e maturação. Aumentamos 60% na eficiência da seleção e melhoramos a qualidade do produto final.",
    author: "Maria Santos",
    position: "Gerente de Produção",
    company: "Café Premium do Sul",
    initials: "MS",
    rating: 5,
    metrics: {
      icon: Clock,
      value: "+60%",
      label: "Eficiência",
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

const sectors = ["Agronegócio", "Varejo", "Indústria", "Logística", "Mineração", "Alimentício"]

export default function SupervisaoTestimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Empresas que Automatizaram com IA</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Veja como empresas de diferentes setores estão eliminando processos manuais e alcançando resultados
            extraordinários com nossa IA de visão computacional.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-slate-800/50 border-slate-700 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 group h-full"
            >
              <CardContent className="p-8 h-full flex flex-col">
                <div className="flex-1 space-y-6">
                  {/* Quote Icon and Rating */}
                  <div className="flex justify-between items-start">
                    <Quote className="h-8 w-8 text-indigo-400 opacity-50" />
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
                  <div className="bg-gradient-to-r from-indigo-500/10 to-teal-500/10 rounded-lg p-4 border border-indigo-500/20">
                    <div className="flex items-center space-x-3">
                      <testimonial.metrics.icon className="h-6 w-6 text-indigo-400" />
                      <div>
                        <div className="text-2xl font-bold text-indigo-400">{testimonial.metrics.value}</div>
                        <div className="text-gray-400 text-sm">{testimonial.metrics.label}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center space-x-4 pt-6 border-t border-slate-700 mt-6">
                  <Avatar className="h-12 w-12 bg-gradient-to-br from-indigo-500 to-teal-500">
                    <AvatarFallback className="text-white font-semibold bg-transparent">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-white group-hover:text-indigo-400 transition-colors">
                      {testimonial.author}
                    </div>
                    <div className="text-gray-400 text-sm">{testimonial.position}</div>
                    <div className="text-indigo-400 text-sm font-medium">{testimonial.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Sectors */}
        <div className="text-center">
          <p className="text-gray-400 mb-8">Setores que confiam na nossa IA:</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {sectors.map((sector, index) => (
              <div key={index} className="text-gray-500 font-semibold text-lg">
                {sector}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-indigo-400 mb-2">50+</div>
            <div className="text-gray-300">Projetos Ativos</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-indigo-400 mb-2">1M+</div>
            <div className="text-gray-300">Objetos Analisados</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-indigo-400 mb-2">99.8%</div>
            <div className="text-gray-300">Precisão Média</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-indigo-400 mb-2">24/7</div>
            <div className="text-gray-300">Monitoramento</div>
          </div>
        </div>
      </div>
    </section>
  )
}
