"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Users, Zap, Target } from "lucide-react"

export default function AboutSection() {
  return (
    <section id="sobre" className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 mb-4">
            Sobre a B7 Inovação
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Fábrica de Software Especializada</h2>
        </div>

        {/* Main Description */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <p className="text-xl text-gray-300 leading-relaxed">
            A B7 Inovação é uma fábrica de software especializada em criar soluções tecnológicas inovadoras e
            personalizadas para empresas de todos os tamanhos e setores. Nossa equipe é composta por desenvolvedores,
            designers e especialistas em tecnologia, comprometidos em entregar projetos de alta qualidade, eficientes e
            escaláveis. Com um foco centrado no cliente, oferecemos desde consultoria e planejamento até
            desenvolvimento, implementação e suporte contínuo.
          </p>
        </div>

        {/* Competitive Advantages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          <Card className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 group">
            <CardContent className="p-6 text-center">
              <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg w-fit mx-auto mb-4">
                <Users className="h-8 w-8 text-cyan-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                Equipe Multidisciplinar
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Nossa equipe é composta por especialistas em várias áreas, incluindo desenvolvimento, design,
                experiência do usuário, gestão de projetos e análise de dados.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 group">
            <CardContent className="p-6 text-center">
              <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg w-fit mx-auto mb-4">
                <Code className="h-8 w-8 text-cyan-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                Tecnologia Avançada
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Utilizamos as tecnologias mais avançadas e metodologias de desenvolvimento para criar soluções que
                agregam valor ao negócio.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 group">
            <CardContent className="p-6 text-center">
              <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg w-fit mx-auto mb-4">
                <Zap className="h-8 w-8 text-cyan-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                Suporte ao Cliente
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Oferecemos suporte contínuo, com uma equipe dedicada a resolver problemas e garantir que os sistemas
                funcionem sem interrupções.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 group">
            <CardContent className="p-6 text-center">
              <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg w-fit mx-auto mb-4">
                <Target className="h-8 w-8 text-cyan-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                Parcerias Estratégicas
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Colaboramos com empresas líderes em tecnologia, garantindo que nossos projetos estejam sempre
                atualizados com as tendências do mercado.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
