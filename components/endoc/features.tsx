"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Shield, Zap, Users, Cloud, Smartphone, CheckCircle } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Certificação ICP-Brasil",
    description: "Assinaturas com validade jurídica total e certificação oficial",
    details: [
      "Certificado digital ICP-Brasil",
      "Validade jurídica garantida",
      "Conformidade com MP 2.200-2",
      "Reconhecimento em tribunais",
    ],
    color: "from-orange-500 to-yellow-500",
  },
  {
    icon: FileText,
    title: "Gestão Completa de Contratos",
    description: "Organize, envie e acompanhe todos os seus documentos",
    details: [
      "Upload de documentos em lote",
      "Templates personalizáveis",
      "Histórico completo de assinaturas",
      "Organização por categorias",
    ],
    color: "from-red-500 to-orange-500",
  },
  {
    icon: Zap,
    title: "Processo Super Ágil",
    description: "Assinatura em minutos, não em dias ou semanas",
    details: ["Assinatura em 3 cliques", "Notificações automáticas", "Lembretes inteligentes", "Processo 100% digital"],
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Users,
    title: "Múltiplos Signatários",
    description: "Gerencie assinaturas de várias pessoas facilmente",
    details: [
      "Ordem de assinatura definida",
      "Notificações personalizadas",
      "Acompanhamento em tempo real",
      "Aprovações em cascata",
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Cloud,
    title: "Armazenamento Seguro",
    description: "Seus documentos protegidos na nuvem com backup automático",
    details: [
      "Criptografia de ponta a ponta",
      "Backup automático diário",
      "Acesso de qualquer lugar",
      "Histórico de versões",
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Smartphone,
    title: "Assinatura Mobile",
    description: "Assine documentos pelo celular com a mesma segurança",
    details: ["App iOS e Android", "Assinatura biométrica", "Interface otimizada", "Sincronização automática"],
    color: "from-green-500 to-emerald-500",
  },
]

export default function EndocFeatures() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-4 py-2 mb-4">
            Tecnologia Avançada
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            A plataforma mais segura para assinatura digital
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Desenvolvido com as mais altas tecnologias de segurança e certificação, garantindo validade jurídica total
            para todos os seus documentos.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10 hover:-translate-y-2"
            >
              <CardHeader className="pb-4">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} w-fit mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                  {feature.title}
                </CardTitle>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{feature.description}</p>
              </CardHeader>

              <CardContent>
                <ul className="space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center space-x-3 text-gray-300">
                      <CheckCircle className="h-4 w-4 text-orange-400 flex-shrink-0" />
                      <span className="text-sm">{detail}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Legal Compliance Section */}
        <div className="mt-16 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 rounded-2xl p-8 border border-orange-500/20">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">100% Conforme a Legislação</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              O EnDoc atende a todas as exigências legais para assinatura digital no Brasil
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-orange-400 font-semibold">MP 2.200-2</div>
              <div className="text-gray-400 text-sm">Medida Provisória</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-orange-400 font-semibold">Lei 14.063</div>
              <div className="text-gray-400 text-sm">Assinatura Eletrônica</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-orange-400 font-semibold">ICP-Brasil</div>
              <div className="text-gray-400 text-sm">Certificação</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-orange-400 font-semibold">LGPD</div>
              <div className="text-gray-400 text-sm">Proteção de Dados</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
