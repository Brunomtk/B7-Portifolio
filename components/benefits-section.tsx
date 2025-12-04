"use client"

import { Shield, Zap, Puzzle, Cloud, Smartphone, BarChart3, HeadphonesIcon, Settings } from "lucide-react"

const benefits = [
  {
    icon: Shield,
    title: "Segurança e LGPD",
    description:
      "Todos os sistemas seguem as melhores práticas de segurança, com autenticação segura e compliance com a LGPD.",
  },
  {
    icon: Zap,
    title: "Alta Performance e Escalabilidade",
    description: "Arquitetura modular e performática, preparada para crescer junto com seu negócio.",
  },
  {
    icon: Settings,
    title: "Personalização e Flexibilidade",
    description: "Criamos soluções sob medida: do visual às regras de negócio.",
  },
  {
    icon: Puzzle,
    title: "Integrações com APIs Externas",
    description: "Integramos com ferramentas de mercado (Gov, ERPs, e-mails, sistemas de pagamento, etc.).",
  },
  {
    icon: Smartphone,
    title: "Responsividade Total",
    description: "Visualização perfeita em desktop, tablet e smartphone.",
  },
  {
    icon: BarChart3,
    title: "Dashboards Inteligentes",
    description: "Visão clara de dados com relatórios, gráficos e insights em tempo real.",
  },
  {
    icon: Cloud,
    title: "Infraestrutura em Nuvem",
    description: "Acesso de qualquer lugar, com backups automáticos e servidores de alta disponibilidade.",
  },
  {
    icon: HeadphonesIcon,
    title: "Suporte Técnico Personalizado",
    description: "Acompanhamento próximo desde a implantação até melhorias contínuas.",
  },
]

export default function BenefitsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Por que escolher soluções B7?</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Todos os nossos sistemas são criados com tecnologia moderna, foco no desempenho e usabilidade.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-6 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-1"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                {/* Icon */}
                <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg group-hover:from-cyan-500/30 group-hover:to-blue-500/30 transition-all duration-300">
                  <benefit.icon className="h-8 w-8 text-cyan-400 group-hover:text-cyan-300 transition-all duration-300 group-hover:scale-110" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 text-cyan-400 font-semibold">
            <span className="w-8 h-px bg-gradient-to-r from-transparent to-cyan-400"></span>
            <span>Tecnologia que gera resultados</span>
            <span className="w-8 h-px bg-gradient-to-l from-transparent to-cyan-400"></span>
          </div>
        </div>
      </div>
    </section>
  )
}
