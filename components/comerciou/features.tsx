"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Package, DollarSign, Users, BarChart3, Smartphone, CheckCircle } from "lucide-react"

const features = [
  {
    icon: ShoppingCart,
    title: "Sistema de Vendas Completo",
    description: "PDV moderno com controle total de pedidos e vendas",
    details: [
      "PDV touch screen intuitivo",
      "Vendas online e presenciais",
      "Controle de mesas e comandas",
      "Integração com delivery",
    ],
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Package,
    title: "Gestão de Estoque Inteligente",
    description: "Controle preciso de produtos com alertas automáticos",
    details: [
      "Controle de entrada e saída",
      "Alertas de estoque baixo",
      "Relatórios de giro de produtos",
      "Código de barras integrado",
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: DollarSign,
    title: "Fluxo de Caixa em Tempo Real",
    description: "Controle financeiro completo com visão clara do negócio",
    details: [
      "Entradas e saídas detalhadas",
      "Contas a pagar e receber",
      "Relatórios de lucratividade",
      "Fechamento de caixa automático",
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Users,
    title: "CRM Integrado",
    description: "Gestão completa de clientes com histórico de compras",
    details: [
      "Cadastro completo de clientes",
      "Histórico de pedidos",
      "Programa de fidelidade",
      "Campanhas de marketing",
    ],
    color: "from-orange-500 to-red-500",
  },
  {
    icon: BarChart3,
    title: "Relatórios e Analytics",
    description: "Dashboards inteligentes com métricas de performance",
    details: [
      "Vendas por período",
      "Produtos mais vendidos",
      "Performance de funcionários",
      "Análise de lucratividade",
    ],
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Smartphone,
    title: "App Mobile Completo",
    description: "Gerencie seu negócio de qualquer lugar",
    details: ["Dashboard mobile", "Vendas pelo celular", "Notificações em tempo real", "Relatórios mobile"],
    color: "from-yellow-500 to-orange-500",
  },
]

export default function ComerciouFeatures() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 mb-4">
            Sistema Completo
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Tudo que seu comércio precisa em um só lugar
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Desenvolvido especificamente para restaurantes, bares e comércios, com todas as ferramentas necessárias para
            aumentar suas vendas e lucros.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-2"
            >
              <CardHeader className="pb-4">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} w-fit mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-white group-hover:text-green-400 transition-colors">
                  {feature.title}
                </CardTitle>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{feature.description}</p>
              </CardHeader>

              <CardContent>
                <ul className="space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center space-x-3 text-gray-300">
                      <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                      <span className="text-sm">{detail}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Integration Section */}
        <div className="mt-16 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl p-8 border border-green-500/20">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">Integrações Poderosas</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Conecte o Comerciou ERP com as principais plataformas do mercado
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-green-400 font-semibold">iFood</div>
              <div className="text-gray-400 text-sm">Delivery</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-green-400 font-semibold">Uber Eats</div>
              <div className="text-gray-400 text-sm">Delivery</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-green-400 font-semibold">Stone</div>
              <div className="text-gray-400 text-sm">Pagamentos</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-green-400 font-semibold">Mercado Pago</div>
              <div className="text-gray-400 text-sm">Pagamentos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
