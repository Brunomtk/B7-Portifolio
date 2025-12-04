"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building, ShoppingCart, Heart, Truck } from "lucide-react"

const projects = [
  {
    icon: Building,
    title: "Plataforma de Gestão de Processos Empresariais",
    client: "Indústria de Automação",
    description:
      "Desenvolvimento de um sistema ERP personalizado que integrou diversos departamentos da empresa, automatizando processos como gestão de estoque, vendas e financeiro.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: ShoppingCart,
    title: "Aplicativo Mobile de E-commerce",
    client: "Rede de Varejo",
    description:
      "Criação de um aplicativo mobile para iOS e Android com funcionalidades avançadas de busca, recomendações personalizadas e integração com múltiplos métodos de pagamento.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Heart,
    title: "Sistema de Gestão para Saúde",
    client: "Clínica Médica",
    description:
      "Desenvolvimento de um sistema completo de gestão para clínicas, incluindo agendamento de consultas, prontuários eletrônicos e comunicação com convênios de saúde.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Truck,
    title: "Integração de Sistemas para Logística",
    client: "Empresa de Logística e Transporte",
    description:
      "Implementação de uma solução de integração de sistemas que conectou o software de gestão da frota com plataformas de rastreamento e de planejamento de rotas.",
    color: "from-orange-500 to-red-500",
  },
]

export default function ProjectsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 mb-4">Projetos</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Principais Projetos Desenvolvidos</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Conheça alguns dos projetos que desenvolvemos para nossos clientes em diferentes setores.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-2"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${project.color}`}>
                    <project.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </CardTitle>
                    <p className="text-cyan-400 text-sm font-medium">Cliente | {project.client}</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors">
                  {project.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
