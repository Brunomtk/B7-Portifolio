"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ZoomIn, X } from "lucide-react"

const screenshots = [
  {
    title: "Gestão de Campanhas",
    src: "/placeholder.svg?height=300&width=400",
    description: "Interface completa para criação, edição e otimização de campanhas em múltiplas plataformas",
    category: "Campanhas",
  },
  {
    title: "Relatórios de ROI",
    src: "/placeholder.svg?height=300&width=400",
    description: "Análise detalhada de retorno sobre investimento com gráficos interativos e métricas avançadas",
    category: "Relatórios",
  },
  {
    title: "Otimização IA",
    src: "/placeholder.svg?height=300&width=400",
    description: "Painel de inteligência artificial com sugestões automáticas e otimizações em tempo real",
    category: "IA",
  },
  {
    title: "Análise de Público",
    src: "/placeholder.svg?height=300&width=400",
    description: "Segmentação avançada de público-alvo com insights demográficos e comportamentais",
    category: "Público",
  },
  {
    title: "Configurações Avançadas",
    src: "/placeholder.svg?height=300&width=400",
    description: "Painel de configurações com automações, alertas e integrações personalizáveis",
    category: "Configurações",
  },
]

export default function TrafegoPagoGallery() {
  const [selectedImage, setSelectedImage] = useState<any>(null)

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Veja a Plataforma em Ação</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Explore as principais telas da nossa plataforma de tráfego pago e descubra como cada funcionalidade foi
            pensada para maximizar seus resultados.
          </p>
        </div>

        {/* Screenshots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {screenshots.map((screenshot, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-purple-500/50 transition-all duration-300 overflow-hidden hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-2"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <div className="w-full h-64 bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <div className="w-16 h-16 bg-purple-500/30 rounded-lg flex items-center justify-center mx-auto">
                        <span className="text-purple-400 font-bold text-lg">{screenshot.category}</span>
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
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {screenshot.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-white mb-2 text-lg group-hover:text-purple-400 transition-colors">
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
              <div className="w-full h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 bg-purple-500/30 rounded-lg flex items-center justify-center mx-auto">
                    <span className="text-purple-400 font-bold text-2xl">{selectedImage.category}</span>
                  </div>
                  <h3 className="text-white font-bold text-xl">{selectedImage.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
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
