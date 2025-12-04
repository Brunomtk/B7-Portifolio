"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ZoomIn, X } from "lucide-react"
import Image from "next/image"

const screenshots = [
  {
    title: "Dashboard de Vendas",
    src: "/images/comerciou/dashboard.png",
    description:
      "Painel completo com métricas de vendas, gráficos de performance e indicadores financeiros em tempo real",
    category: "Dashboard",
  },
  {
    title: "Fluxo de Caixa Detalhado",
    src: "/images/comerciou/fluxo-caixa.png",
    description: "Controle financeiro completo com entradas, saídas, saldo atual e projeções de fluxo de caixa",
    category: "Financeiro",
  },
  {
    title: "Catálogo de Produtos",
    src: "/images/comerciou/grid-produtos.png",
    description: "Grid visual de produtos com preços, estoque disponível e informações detalhadas para vendas",
    category: "Produtos",
  },
  {
    title: "Gestão de Clientes",
    src: "/images/comerciou/clientes.png",
    description: "Sistema completo de cadastro e gestão de clientes com histórico de compras e dados organizados",
    category: "CRM",
  },
  {
    title: "Tela de Login Segura",
    src: "/images/comerciou/login.png",
    description: "Interface de autenticação moderna e segura com design profissional e acesso rápido",
    category: "Segurança",
  },
]

export default function ComerciouGallery() {
  const [selectedImage, setSelectedImage] = useState<any>(null)

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Veja o Sistema em Funcionamento</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Explore as principais telas do Comerciou ERP e descubra como cada funcionalidade foi desenvolvida para
            maximizar suas vendas e lucros.
          </p>
        </div>

        {/* Screenshots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {screenshots.map((screenshot, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-green-500/50 transition-all duration-300 overflow-hidden hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-2"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <Image
                    src={screenshot.src || "/placeholder.svg"}
                    alt={screenshot.title}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button
                      size="sm"
                      className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30"
                      onClick={() => setSelectedImage(screenshot)}
                    >
                      <ZoomIn className="h-4 w-4 mr-2" />
                      Ver Detalhes
                    </Button>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {screenshot.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-white mb-2 text-lg group-hover:text-green-400 transition-colors">
                    {screenshot.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                    {screenshot.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Modal for image preview */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="max-w-5xl w-full bg-slate-800 rounded-lg overflow-hidden relative">
              <button
                className="absolute top-4 right-4 z-10 bg-slate-700 hover:bg-slate-600 text-white p-2 rounded-full transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                <X className="h-5 w-5" />
              </button>
              <Image
                src={selectedImage.src || "/placeholder.svg"}
                alt={selectedImage.title}
                width={800}
                height={600}
                className="w-full h-auto"
              />
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {selectedImage.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{selectedImage.title}</h3>
                <p className="text-gray-300 leading-relaxed">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
