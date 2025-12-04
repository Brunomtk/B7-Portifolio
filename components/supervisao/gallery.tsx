"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ZoomIn, X } from "lucide-react"

const screenshots = [
  {
    title: "Dashboard de Monitoramento",
    src: "/placeholder.svg?height=300&width=400",
    description: "Central de controle com visualização em tempo real de todas as câmeras e análises de IA ativas",
    category: "Dashboard",
  },
  {
    title: "Análise de Gado",
    src: "/placeholder.svg?height=300&width=400",
    description: "Sistema de contagem e identificação automática de cabeças de gado com precisão de 99.8%",
    category: "Agronegócio",
  },
  {
    title: "Classificação de Café",
    src: "/placeholder.svg?height=300&width=400",
    description: "IA especializada em análise de grãos de café: maturação, qualidade, espécie e defeitos",
    category: "Agricultura",
  },
  {
    title: "Controle de Produtos",
    src: "/placeholder.svg?height=300&width=400",
    description: "Monitoramento automático de produtos em esteiras, checkout e áreas de estoque",
    category: "Varejo",
  },
  {
    title: "Relatórios Inteligentes",
    src: "/placeholder.svg?height=300&width=400",
    description: "Dashboards com métricas detalhadas, gráficos de tendências e alertas personalizáveis",
    category: "Analytics",
  },
  {
    title: "Configuração de IA",
    src: "/placeholder.svg?height=300&width=400",
    description: "Interface para treinamento personalizado da IA e configuração de regras de detecção",
    category: "Configuração",
  },
]

export default function SupervisaoGallery() {
  const [selectedImage, setSelectedImage] = useState<any>(null)

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Veja a IA em Funcionamento</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Explore as principais interfaces do sistema Supervisão e descubra como nossa IA com visão computacional está
            revolucionando a automação de conferência.
          </p>
        </div>

        {/* Screenshots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {screenshots.map((screenshot, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-indigo-500/50 transition-all duration-300 overflow-hidden hover:shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-2"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <div className="w-full h-64 bg-gradient-to-br from-indigo-500/20 to-teal-500/20 flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <div className="w-16 h-16 bg-indigo-500/30 rounded-lg flex items-center justify-center mx-auto">
                        <span className="text-indigo-400 font-bold text-lg">{screenshot.category}</span>
                      </div>
                      <p className="text-gray-300 text-sm">{screenshot.title}</p>
                    </div>
                  </div>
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
                    <span className="bg-gradient-to-r from-indigo-500 to-teal-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {screenshot.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-white mb-2 text-lg group-hover:text-indigo-400 transition-colors">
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
              <div className="w-full h-96 bg-gradient-to-br from-indigo-500/20 to-teal-500/20 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 bg-indigo-500/30 rounded-lg flex items-center justify-center mx-auto">
                    <span className="text-indigo-400 font-bold text-2xl">{selectedImage.category}</span>
                  </div>
                  <h3 className="text-white font-bold text-xl">{selectedImage.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="bg-gradient-to-r from-indigo-500 to-teal-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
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
