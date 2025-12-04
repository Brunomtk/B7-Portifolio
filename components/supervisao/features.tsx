"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Eye, Brain, Camera, BarChart3, Zap, Shield, CheckCircle } from "lucide-react"

const features = [
  {
    icon: Eye,
    title: "Visão Computacional Avançada",
    description: "IA treinada para identificar e analisar objetos com precisão superior a 99%",
    details: [
      "Reconhecimento de objetos em tempo real",
      "Detecção de formas e padrões",
      "Análise de qualidade visual",
      "Classificação automática",
    ],
    color: "from-indigo-500 to-teal-500",
  },
  {
    icon: Brain,
    title: "Aprendizado de Máquina",
    description: "Sistema que aprende continuamente e melhora sua precisão",
    details: [
      "Treinamento personalizado",
      "Adaptação a novos cenários",
      "Melhoria contínua de precisão",
      "Modelos especializados por setor",
    ],
    color: "from-purple-500 to-blue-500",
  },
  {
    icon: Camera,
    title: "Processamento em Tempo Real",
    description: "Análise instantânea de imagens e vídeos ao vivo",
    details: ["Processamento de múltiplas câmeras", "Alertas instantâneos"],
    color: "from-green-500 to-cyan-500",
  },
  {
    icon: BarChart3,
    title: "Analytics e Relatórios",
    description: "Dashboards completos com métricas e insights detalhados",
    details: ["Relatórios automatizados", "Gráficos de tendências", "Exportação de dados", "Alertas personalizáveis"],
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Zap,
    title: "Automação Completa",
    description: "Processos totalmente automatizados sem intervenção humana",
    details: [
      "Contagem automática",
      "Classificação inteligente",
      "Ações baseadas em regras",
      "Integração com sistemas",
    ],
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Shield,
    title: "Segurança e Privacidade",
    description: "Proteção total dos dados com processamento local",
    details: ["Processamento edge computing", "Criptografia de dados", "Compliance LGPD", "Acesso controlado"],
    color: "from-red-500 to-pink-500",
  },
]

export default function SupervisaoFeatures() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-indigo-500 to-teal-500 text-white px-4 py-2 mb-4">
            Tecnologia de Ponta
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">IA que vê, entende e age automaticamente</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Desenvolvido com as mais avançadas tecnologias de visão computacional e aprendizado de máquina para
            automação total de processos de conferência.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-2"
            >
              <CardHeader className="pb-4">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} w-fit mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {feature.title}
                </CardTitle>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{feature.description}</p>
              </CardHeader>

              <CardContent>
                <ul className="space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center space-x-3 text-gray-300">
                      <CheckCircle className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                      <span className="text-sm">{detail}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Use Cases Section */}
        <div className="mt-16 bg-gradient-to-r from-indigo-500/10 to-teal-500/10 rounded-2xl p-8 border border-indigo-500/20">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">Casos de Uso Reais</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">Veja como nossa IA está revolucionando diferentes setores</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-indigo-400 font-semibold mb-2">Agronegócio</div>
              <div className="text-gray-400 text-sm">
                Contagem de gado, análise de plantações, classificação de grãos
              </div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-indigo-400 font-semibold mb-2">Varejo</div>
              <div className="text-gray-400 text-sm">Controle de estoque, análise de produtos, detecção de furtos</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-indigo-400 font-semibold mb-2">Indústria</div>
              <div className="text-gray-400 text-sm">
                Controle de qualidade, inspeção automatizada, contagem de peças
              </div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-600">
              <div className="text-indigo-400 font-semibold mb-2">Logística</div>
              <div className="text-gray-400 text-sm">Rastreamento de volumes, conferência de cargas, otimização</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
