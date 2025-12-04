"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, Quote, Clock, Shield, FileText } from "lucide-react"

const testimonials = [
  {
    quote:
      "O EnDoc revolucionou nossos contratos! Reduzimos de 3 semanas para 5 minutos o tempo de assinatura. A certificação ICP-Brasil nos dá total segurança jurídica. Incrível!",
    author: "Mariana Borges",
    position: "Diretora Jurídica",
    company: "Vértice Advocacia",
    initials: "MB",
    rating: 5,
    metrics: {
      icon: Clock,
      value: "5 min",
      label: "Tempo de Assinatura",
    },
  },
  {
    quote:
      "Impressionante como conseguimos organizar mais de 500 contratos de forma tão eficiente. O processo é intuitivo e nossos clientes adoram a praticidade. Recomendo!",
    author: "Carlos Eduardo",
    position: "Sócio-Diretor",
    company: "Eduardo & Associados",
    initials: "CE",
    rating: 5,
    metrics: {
      icon: FileText,
      value: "500+",
      label: "Contratos Organizados",
    },
  },
  {
    quote:
      "A segurança do EnDoc é incomparável. Certificação ICP-Brasil, criptografia avançada e total conformidade legal. Nossos clientes confiam 100% no processo digital.",
    author: "Ana Paula Santos",
    position: "Advogada Especialista",
    company: "Santos Consultoria Jurídica",
    initials: "AS",
    rating: 5,
    metrics: {
      icon: Shield,
      value: "100%",
      label: "Segurança Jurídica",
    },
  },
]

const clientTypes = ["Escritórios de Advocacia", "Imobiliárias", "Consultorias", "Empresas de TI", "Startups", "Bancos"]

export default function EndocTestimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Profissionais que Confiam no EnDoc</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Veja como advogados, empresários e profissionais estão agilizando seus processos com total segurança
            jurídica.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-slate-800/50 border-slate-700 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10 group h-full"
            >
              <CardContent className="p-8 h-full flex flex-col">
                <div className="flex-1 space-y-6">
                  {/* Quote Icon and Rating */}
                  <div className="flex justify-between items-start">
                    <Quote className="h-8 w-8 text-orange-400 opacity-50" />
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
                  <div className="bg-gradient-to-r from-orange-500/10 to-yellow-500/10 rounded-lg p-4 border border-orange-500/20">
                    <div className="flex items-center space-x-3">
                      <testimonial.metrics.icon className="h-6 w-6 text-orange-400" />
                      <div>
                        <div className="text-2xl font-bold text-orange-400">{testimonial.metrics.value}</div>
                        <div className="text-gray-400 text-sm">{testimonial.metrics.label}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center space-x-4 pt-6 border-t border-slate-700 mt-6">
                  <Avatar className="h-12 w-12 bg-gradient-to-br from-orange-500 to-yellow-500">
                    <AvatarFallback className="text-white font-semibold bg-transparent">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-white group-hover:text-orange-400 transition-colors">
                      {testimonial.author}
                    </div>
                    <div className="text-gray-400 text-sm">{testimonial.position}</div>
                    <div className="text-orange-400 text-sm font-medium">{testimonial.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Client Types */}
        <div className="text-center">
          <p className="text-gray-400 mb-8">Segmentos que confiam no EnDoc:</p>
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
            <div className="text-4xl font-bold text-orange-400 mb-2">1000+</div>
            <div className="text-gray-300">Documentos Assinados</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-400 mb-2">100%</div>
            <div className="text-gray-300">Validade Jurídica</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-400 mb-2">99%</div>
            <div className="text-gray-300">Satisfação</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-400 mb-2">24/7</div>
            <div className="text-gray-300">Suporte</div>
          </div>
        </div>
      </div>
    </section>
  )
}
