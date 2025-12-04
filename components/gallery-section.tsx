"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Calculator,
  FileText,
  ShoppingCart,
  Target,
  Shield,
  Users,
  Building2,
  TrendingUp,
  Clock,
  CheckCircle,
  Filter,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const systems = [
  {
    id: "tarefa-contabil",
    title: "Tarefa Contábil",
    description:
      "Sistema completo de gestão contábil com automação de processos e controle de prazos para escritórios contábeis.",
    image: "/images/tarefa-contabil/dashboard.png",
    category: "ERP",
    gradient: "from-cyan-500 to-blue-500",
    icon: Calculator,
    features: ["Gestão de Clientes", "Controle de Prazos", "Relatórios Automáticos", "Dashboard Intuitivo"],
    stats: {
      users: "2.5K+",
      companies: "150+",
      documents: "50K+",
    },
    link: "/tarefa-contabil",
  },
  {
    id: "endoc",
    title: "EnDoc",
    description: "Plataforma de assinatura digital e gestão de documentos com validade jurídica e segurança avançada.",
    image: "/images/endoc/dashboard-upload.png",
    category: "Documentos",
    gradient: "from-cyan-500 to-blue-500",
    icon: FileText,
    features: ["Assinatura Digital", "Gestão de Contratos", "Validade Jurídica", "Armazenamento Seguro"],
    stats: {
      users: "1.8K+",
      companies: "80+",
      documents: "25K+",
    },
    link: "/endoc",
  },
  {
    id: "comerciou",
    title: "Comerciou ERP",
    description: "Sistema ERP completo para gestão empresarial com módulos integrados de vendas, estoque e financeiro.",
    image: "/images/comerciou/dashboard.png",
    category: "ERP",
    gradient: "from-cyan-500 to-blue-500",
    icon: ShoppingCart,
    features: ["Gestão de Vendas", "Controle de Estoque", "Fluxo de Caixa", "Relatórios Gerenciais"],
    stats: {
      users: "3.2K+",
      companies: "200+",
      documents: "75K+",
    },
    link: "/comerciou-erp",
  },
  {
    id: "trafego-pago",
    title: "Tráfego Pago",
    description:
      "Serviço especializado de gestão de campanhas de tráfego pago com criação de artes e otimização de ROI.",
    image: "/images/trafego-pago/hero-image.jpeg",
    category: "Marketing",
    gradient: "from-cyan-500 to-blue-500",
    icon: Target,
    features: ["Gestão de Campanhas", "Criação de Artes", "Otimização de ROI", "Relatórios Detalhados"],
    stats: {
      users: "500+",
      companies: "100+",
      documents: "10M+",
    },
    link: "/trafego-pago",
  },
  {
    id: "supervisao",
    title: "Supervisão",
    description:
      "Sistema avançado de monitoramento e supervisão com processamento em tempo real e alertas inteligentes.",
    image: "/images/supervisao/hero-image.jpeg",
    category: "Monitoramento",
    gradient: "from-cyan-500 to-blue-500",
    icon: Shield,
    features: ["Monitoramento 24/7", "Alertas Inteligentes", "Processamento em Tempo Real", "Dashboard Avançado"],
    stats: {
      users: "800+",
      companies: "60+",
      documents: "15K+",
    },
    link: "/supervisao",
  },
]

const categories = [
  { id: "all", label: "Todos", icon: Building2 },
  { id: "ERP", label: "ERP", icon: Calculator },
  { id: "Documentos", label: "Documentos", icon: FileText },
  { id: "Marketing", label: "Marketing", icon: Target },
  { id: "Monitoramento", label: "Monitoramento", icon: Shield },
]

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredSystems =
    activeCategory === "all" ? systems : systems.filter((system) => system.category === activeCategory)

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 text-sm font-semibold mb-4">
            💼 Nossos Sistemas
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Vitrine de{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Sistemas</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Conheça nossas soluções tecnológicas desenvolvidas para otimizar processos e impulsionar resultados
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg hover:shadow-cyan-500/25"
                    : "border-2 border-slate-600 text-gray-300 hover:border-cyan-500 hover:text-cyan-400"
                }`}
              >
                <IconComponent className="w-4 h-4 mr-2" />
                {category.label}
              </Button>
            )
          })}
        </div>

        {/* Systems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredSystems.map((system) => {
            const IconComponent = system.icon
            return (
              <Card
                key={system.id}
                className="group overflow-hidden bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={system.image || "/placeholder.svg"}
                    alt={`${system.title} - B7 Inovação`}
                    width={500}
                    height={300}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${system.gradient} opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex items-center justify-center`}
                  >
                    <IconComponent className="w-16 h-16 text-white" />
                  </div>
                  <Badge className={`absolute top-4 right-4 bg-gradient-to-r ${system.gradient} text-white px-3 py-1`}>
                    {system.category}
                  </Badge>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${system.gradient}`}>
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {system.title}
                    </h3>
                  </div>

                  <p className="text-gray-400 mb-4 leading-relaxed group-hover:text-gray-300 transition-colors">
                    {system.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-4">
                    {system.features.slice(0, 3).map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-cyan-400" />
                        <span className="text-sm text-gray-400">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-slate-700/50 rounded-lg">
                    <div className="text-center">
                      <div
                        className={`text-lg font-bold bg-gradient-to-r ${system.gradient} bg-clip-text text-transparent`}
                      >
                        {system.stats.users}
                      </div>
                      <div className="text-xs text-gray-500">Usuários</div>
                    </div>
                    <div className="text-center">
                      <div
                        className={`text-lg font-bold bg-gradient-to-r ${system.gradient} bg-clip-text text-transparent`}
                      >
                        {system.stats.companies}
                      </div>
                      <div className="text-xs text-gray-500">Empresas</div>
                    </div>
                    <div className="text-center">
                      <div
                        className={`text-lg font-bold bg-gradient-to-r ${system.gradient} bg-clip-text text-transparent`}
                      >
                        {system.stats.documents}
                      </div>
                      <div className="text-xs text-gray-500">Registros</div>
                    </div>
                  </div>

                  <Link href={system.link}>
                    <Button
                      className={`w-full bg-gradient-to-r ${system.gradient} hover:opacity-90 text-white font-semibold py-3 rounded-lg transition-all duration-300 group-hover:shadow-lg hover:shadow-cyan-500/25`}
                    >
                      Ver Detalhes
                      <TrendingUp className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl p-12 border border-slate-600">
          <Users className="w-16 h-16 mx-auto mb-6 text-cyan-400" />
          <h3 className="text-3xl font-bold mb-4 text-white">Precisa de uma Solução Personalizada?</h3>
          <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
            Nossa equipe desenvolve sistemas sob medida para atender às necessidades específicas do seu negócio
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
              onClick={() => window.open("https://wa.me/553499790566", "_blank")}
            >
              <Clock className="mr-2 w-5 h-5" />
              Solicitar Orçamento
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-slate-600 text-gray-300 hover:border-cyan-500 hover:text-cyan-400 font-semibold px-8 py-4 rounded-full transition-all duration-300 bg-transparent"
            >
              <Filter className="mr-2 w-5 h-5" />
              Ver Todos os Projetos
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
