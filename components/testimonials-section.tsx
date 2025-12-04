"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "A B7 Inovação transformou a forma como gerimos nossos processos. O sistema que eles desenvolveram trouxe muito mais eficiência e visibilidade para o nosso negócio.",
    author: "CEO",
    company: "Indústria de Automação",
    initials: "IA",
    rating: 5,
  },
  {
    quote:
      "O aplicativo desenvolvido pela B7 Inovação foi um divisor de águas para a nossa operação de e-commerce. A equipe foi extremamente atenciosa e entregou uma solução que superou nossas expectativas.",
    author: "Diretor de TI",
    company: "Rede de Varejo",
    initials: "RV",
    rating: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Depoimentos de Clientes</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Veja o que nossos clientes falam sobre nossos projetos e serviços.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group hover-lift"
            >
              <CardContent className="p-8">
                <div className="space-y-6">
                  {/* Quote Icon */}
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

                  {/* Author Info */}
                  <div className="flex items-center space-x-4 pt-4 border-t border-slate-700">
                    <Avatar className="h-12 w-12 bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:scale-110 transition-transform duration-300">
                      <AvatarFallback className="text-white font-semibold bg-transparent">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                        {testimonial.author}
                      </div>
                      <div className="text-gray-400 text-sm">{testimonial.company}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
