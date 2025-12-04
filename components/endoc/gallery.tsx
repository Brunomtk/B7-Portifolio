"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ZoomIn, X } from "lucide-react"
import Image from "next/image"

const screenshots = [
  {
    title: "Dashboard de Upload",
    src: "/images/endoc/dashboard-upload.png",
    description:
      "Central de upload intuitiva com área de arrastar e soltar, organização por pastas e preview de documentos",
    category: "Upload",
  },
  {
    title: "Lista de Contratos",
    src: "/images/endoc/lista-contratos.png",
    description: "Gestão completa de contratos com status detalhado, filtros avançados e acompanhamento de assinaturas",
    category: "Gestão",
  },
  {
    title: "Processo de Assinatura",
    src: "/images/endoc/assinatura-documento.png",
    description: "Interface de assinatura digital em tempo real com validação ICP-Brasil e certificação segura",
    category: "Assinatura",
  },
  {
    title: "Gestão de Documentos",
    src: "/images/endoc/documentos.png",
    description: "Organização inteligente de documentos com busca avançada, categorização e histórico completo",
    category: "Documentos",
  },
  {
    title: "Tela de Login Segura",
    src: "/images/endoc/login.png",
    description: "Interface de autenticação com design moderno, segurança avançada e acesso rápido",
    category: "Segurança",
  },
  {
    title: "Landing Page Institucional",
    src: "/images/endoc/landing-page.png",
    description: "Página promocional completa com funcionalidades, benefícios e informações sobre certificação",
    category: "Marketing",
  },
]

export default function EndocGallery() {
  const [selectedImage, setSelectedImage] = useState<any>(null)

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Veja a Plataforma em Ação</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Explore as principais telas do EnDoc e descubra como cada funcionalidade foi pensada para tornar a
            assinatura digital simples, rápida e 100% segura.
          </p>
        </div>

        {/* Screenshots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {screenshots.map((screenshot, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-orange-500/50 transition-all duration-300 overflow-hidden hover:shadow-lg hover:shadow-orange-500/10 hover:-translate-y-2"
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
                    <span className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {screenshot.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-white mb-2 text-lg group-hover:text-orange-400 transition-colors">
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
                  <span className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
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
