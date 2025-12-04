"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Cloud, Shield, Zap, FileText, BarChart3, Users, ArrowRight, Target, Eye } from "lucide-react"

const products = [
  {
    title: "Tarefa Contábil",
    subtitle: "Automatização contábil com inteligência de processos",
    description:
      "Sistema completo para escritórios de contabilidade com automação de processos, gestão de clientes, controle de tarefas, robôs inteligentes e compliance LGPD.",
    image: "/images/tarefa-contabil/dashboard.png",
    features: [
      { icon: Cloud, text: "100% na nuvem" },
      { icon: Zap, text: "Robôs de automação" },
      { icon: Shield, text: "Segurança LGPD" },
    ],
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "EnDoc",
    subtitle: "Assinatura digital de contratos e documentos",
    description:
      "Plataforma completa de assinatura digital com certificação ICP-Brasil, interface intuitiva, gestão de contratos e processo 100% online e juridicamente válido.",
    image: "/images/endoc/dashboard-upload.png",
    features: [
      { icon: FileText, text: "ICP-Brasil" },
      { icon: Shield, text: "Juridicamente válido" },
      { icon: Zap, text: "Processo ágil" },
    ],
    color: "from-orange-500 to-yellow-500",
  },
  {
    title: "Comerciou ERP",
    subtitle: "Gestão completa de pedidos, financeiro e estoque",
    description:
      "Sistema ERP completo para restaurantes e comércios com controle de vendas, estoque, financeiro, clientes e relatórios inteligentes em tempo real.",
    image: "/images/comerciou/dashboard.png",
    features: [
      { icon: BarChart3, text: "Dashboards inteligentes" },
      { icon: Users, text: "Multi-usuário" },
      { icon: Cloud, text: "Integração APIs" },
    ],
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Tráfego Pago",
    subtitle: "Gestão completa de campanhas e anúncios digitais",
    description:
      "Serviço especializado em gestão de tráfego pago com criação de artes estáticas, otimização de campanhas, relatórios detalhados e gestão em múltiplas plataformas.",
    image: "/placeholder.svg?height=300&width=400",
    features: [
      { icon: Target, text: "Gestão especializada" },
      { icon: BarChart3, text: "ROI otimizado" },
      { icon: Zap, text: "Artes estáticas" },
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Supervisão",
    subtitle: "IA com visão computacional para automação de conferência",
    description:
      "Sistema avançado de inteligência artificial com visão computacional para identificação, contagem e análise automática através de imagens e vídeos em tempo real.",
    image: "/placeholder.svg?height=300&width=400",
    features: [
      { icon: Eye, text: "Visão computacional" },
      { icon: Zap, text: "IA avançada" },
      { icon: BarChart3, text: "Análise em tempo real" },
    ],
    color: "from-indigo-500 to-teal-500",
  },
]

export default function ProductsSection() {
  return (
    <section id="servicos" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Nossos Produtos</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Soluções desenvolvidas sob medida para o seu negócio
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-8xl mx-auto">
          {products.map((product, index) => (
            <Card
              key={index}
              className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-cyan-500/10 hover-lift stagger-item"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-4">
                  <Badge className={`bg-gradient-to-r ${product.color} text-white px-2 py-1 text-xs`}>Produto B7</Badge>
                </div>
                <CardTitle className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {product.title}
                </CardTitle>
                <CardDescription className="text-gray-300 text-xs">{product.subtitle}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Product Image */}
                <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 p-4">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-24 object-cover rounded-lg opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent rounded-lg"></div>
                </div>

                {/* Description */}
                <p className="text-gray-300 leading-relaxed text-xs">{product.description}</p>

                {/* Features */}
                <div className="space-y-1">
                  {product.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2 text-gray-300">
                      <feature.icon className="h-3 w-3 text-cyan-400" />
                      <span className="text-xs">{feature.text}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Button
                  className={`w-full bg-gradient-to-r ${product.color} hover:opacity-90 text-white font-semibold py-2 rounded-lg transition-all duration-300 group/btn text-xs`}
                  onClick={() => window.open("https://wa.me/553497900566", "_blank")}
                >
                  Ver Detalhes
                  <ArrowRight className="ml-1 h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
