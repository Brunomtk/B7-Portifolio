"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Smartphone, Settings, Users, Zap, Wrench, CheckCircle } from "lucide-react"

const services = [
  {
    icon: Code,
    title: "Desenvolvimento de Software Sob Medida",
    description: "Criamos soluções personalizadas para atender às necessidades específicas de cada cliente.",
    features: [
      "Aplicações web e móveis",
      "Sistemas de gestão empresarial (ERP, CRM, etc.)",
      "Automação de processos",
      "Plataformas de e-commerce",
    ],
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Smartphone,
    title: "Desenvolvimento Mobile (iOS e Android)",
    description: "Criamos aplicativos móveis intuitivos e de alto desempenho, focados na experiência do usuário.",
    features: [
      "Aplicativos nativos iOS e Android",
      "Apps híbridos com React Native",
      "Interface intuitiva e responsiva",
      "Integração com APIs e serviços",
    ],
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Users,
    title: "Consultoria e Estratégia de TI",
    description: "Oferecemos consultoria especializada para transformação digital e modernização de sistemas.",
    features: [
      "Análise e diagnóstico de sistemas",
      "Consultoria em transformação digital",
      "Planejamento de estratégias tecnológicas",
      "Otimização de processos",
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Zap,
    title: "Desenvolvimento Ágil",
    description: "Utilizamos metodologias ágeis para garantir eficiência, flexibilidade e entrega rápida.",
    features: [
      "Sprints curtos e entregas frequentes",
      "Iterações contínuas com feedback",
      "Transparência no progresso",
      "Metodologias Scrum e Kanban",
    ],
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Settings,
    title: "Integração de Sistemas",
    description: "Especializados em integrar sistemas para garantir comunicação e fluxo de dados contínuos.",
    features: [
      "Integração via APIs",
      "Conectividade entre ERP, CRM",
      "Automação de fluxos de trabalho",
      "Sincronização de dados",
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Wrench,
    title: "Manutenção e Suporte",
    description: "Garantimos o funcionamento contínuo dos sistemas com monitoramento e manutenção.",
    features: [
      "Monitoramento 24/7",
      "Manutenção preventiva e corretiva",
      "Atualizações de segurança",
      "Suporte técnico especializado",
    ],
    color: "from-red-500 to-orange-500",
  },
]

export default function ServicesSection() {
  return (
    <section id="servicos" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 mb-4">
            Serviços Oferecidos
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Soluções Completas em Tecnologia</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Oferecemos uma gama completa de serviços de desenvolvimento, desde consultoria até implementação e suporte.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-2"
            >
              <CardHeader className="pb-4">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${service.color} w-fit mb-4`}>
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {service.title}
                </CardTitle>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{service.description}</p>
              </CardHeader>

              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3 text-gray-300">
                      <CheckCircle className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
