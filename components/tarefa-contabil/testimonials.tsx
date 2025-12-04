"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, Quote, TrendingUp, Clock, Users } from "lucide-react"

const testimonials = [
  {
    quote:
      "O Tarefa Contábil revolucionou nosso escritório. Reduzimos 80% do tempo gasto com tarefas repetitivas e aumentamos nossa carteira de clientes em 150%. Os robôs funcionam perfeitamente!",
    author: "Lucas Rezende",
    position: "Sócio-Diretor",
    company: "Escritório Cálculo Contábil",
    initials: "LR",
    rating: 5,
    metrics: {
      icon: TrendingUp,
      value: "+150%",
      label: "Crescimento de Clientes",
    },
  },
  {
    quote:
      "Impressionante como conseguimos organizar mais de 200 clientes de forma tão eficiente. O dashboard nos dá uma visão completa do escritório. Recomendo para qualquer contador sério.",
    author: "Ana Carolina Silva",
    position: "Contadora Responsável",
    company: "AC Assessoria Contábil",
    initials: "AC",
    rating: 5,
    metrics: {
      icon: Users,
      value: "200+",
      label: "Clientes Organizados",
    },
  },
  {
    quote:
      "Antes gastávamos 60 horas por semana só com tarefas manuais. Hoje, com a automação, focamos no que realmente importa: consultoria e relacionamento com clientes. Mudou nossa vida!",
    author: "Roberto Mendes",
    position: "Contador",
    company: "Mendes & Associados",
    initials: "RM",
    rating: 5,
    metrics: {
      icon: Clock,
      value: "60h",
      label: "Economia Semanal",
    },
  },
]

const companyLogos = [
  "Escritório Cálculo",
  "AC Assessoria",
  "Mendes & Associados",
  "Silva Contábil",
  "Oliveira & Partners",
  "Costa Consultoria",
]

export default function TarefaContabilTestimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Histórias de Sucesso Reais</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Veja como escritórios de contabilidade estão transformando seus resultados com o Tarefa Contábil.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group h-full"
            >
              <CardContent className="p-8 h-full flex flex-col">
                <div className="flex-1 space-y-6">
                  {/* Quote Icon and Rating */}
                  <div className="flex justify-between items-start">
                    <Quote className="h-8 w-8 text-cyan-400 opacity-50" />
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
                  <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg p-4 border border-cyan-500/20">
                    <div className="flex items-center space-x-3">
                      <testimonial.metrics.icon className="h-6 w-6 text-cyan-400" />
                      <div>
                        <div className="text-2xl font-bold text-cyan-400">{testimonial.metrics.value}</div>
                        <div className="text-gray-400 text-sm">{testimonial.metrics.label}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center space-x-4 pt-6 border-t border-slate-700 mt-6">
                  <Avatar className="h-12 w-12 bg-gradient-to-br from-cyan-500 to-blue-500">
                    <AvatarFallback className="text-white font-semibold bg-transparent">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                      {testimonial.author}
                    </div>
                    <div className="text-gray-400 text-sm">{testimonial.position}</div>
                    <div className="text-cyan-400 text-sm font-medium">{testimonial.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Company Logos */}
        <div className="text-center">
          <p className="text-gray-400 mb-8">Escritórios que confiam no Tarefa Contábil:</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {companyLogos.map((company, index) => (
              <div key={index} className="text-gray-500 font-semibold text-lg">
                {company}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-cyan-400 mb-2">50+</div>
            <div className="text-gray-300">Escritórios Ativos</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-cyan-400 mb-2">10k+</div>
            <div className="text-gray-300">Tarefas Automatizadas</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-cyan-400 mb-2">98%</div>
            <div className="text-gray-300">Satisfação dos Clientes</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-cyan-400 mb-2">24/7</div>
            <div className="text-gray-300">Suporte Técnico</div>
          </div>
        </div>
      </div>
    </section>
  )
}
