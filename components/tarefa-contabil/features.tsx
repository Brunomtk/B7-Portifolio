"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bot, Users, Calendar, BarChart3, Shield, Smartphone, CheckCircle } from "lucide-react"

const features = [
  {
    icon: Bot,
    title: "Robôs Inteligentes",
    description: "Automatização completa de processos repetitivos com IA avançada",
    details: [
      "Leitura automática de documentos",
      "Classificação inteligente de despesas",
      "Geração automática de relatórios",
      "Integração com órgãos governamentais",
    ],
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Users,
    title: "Gestão de Clientes",
    description: "Controle completo da carteira de clientes com histórico detalhado",
    details: [
      "Cadastro completo de clientes",
      "Histórico de interações",
      "Documentos organizados por cliente",
      "Portal exclusivo para cada cliente",
    ],
    color: "from-blue-500 to-purple-500",
  },
  {
    icon: Calendar,
    title: "Controle de Tarefas",
    description: "Gestão inteligente de prazos e obrigações fiscais",
    details: [
      "Calendário fiscal automatizado",
      "Alertas de vencimento",
      "Distribuição automática de tarefas",
      "Controle de status em tempo real",
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: BarChart3,
    title: "Dashboards Inteligentes",
    description: "Visão completa do escritório com métricas em tempo real",
    details: [
      "Gráficos de produtividade",
      "Análise de rentabilidade por cliente",
      "Métricas de performance da equipe",
      "Relatórios personalizáveis",
    ],
    color: "from-green-500 to-cyan-500",
  },
  {
    icon: Shield,
    title: "Segurança LGPD",
    description: "Proteção total dos dados com compliance garantido",
    details: [
      "Criptografia de ponta a ponta",
      "Backup automático em nuvem",
      "Controle de acesso por perfil",
      "Auditoria completa de ações",
    ],
    color: "from-red-500 to-orange-500",
  },
  {
    icon: Smartphone,
    title: "Acesso Mobile",
    description: "Trabalhe de qualquer lugar com app nativo",
    details: [
      "App iOS e Android",
      "Sincronização em tempo real",
      "Notificações push",
      "Interface otimizada para mobile",
    ],
    color: "from-orange-500 to-yellow-500",
  },
]

export default function TarefaContabilFeatures() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 mb-4">
            Funcionalidades Completas
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Tudo que seu escritório precisa em um só lugar
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Desenvolvido especificamente para escritórios de contabilidade, com todas as ferramentas necessárias para
            automatizar e otimizar seus processos.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-2"
            >
              <CardHeader className="pb-4">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} w-fit mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </CardTitle>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{feature.description}</p>
              </CardHeader>

              <CardContent>
                <ul className="space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center space-x-3 text-gray-300">
                      <CheckCircle className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                      <span className="text-sm">{detail}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl p-8 border border-cyan-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">Pronto para revolucionar seu escritório?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Agende uma demonstração gratuita e veja como o Tarefa Contábil pode transformar seus processos e aumentar
              sua produtividade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300"
                onClick={() => window.open("https://wa.me/553497900566", "_blank")}
              >
                Agendar Demonstração Gratuita
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
