"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProductsOpen, setIsProductsOpen] = useState(false)
  const router = useRouter()
  const dropdownRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const navigateToPage = (path: string) => {
    setIsMenuOpen(false)
    setIsProductsOpen(false)
    router.push(path)
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 100)
  }

  const handleHomeClick = () => {
    setIsMenuOpen(false)
    setIsProductsOpen(false)
    if (window.location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      router.push("/")
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" })
      }, 100)
    }
  }

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsProductsOpen(true)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsProductsOpen(false)
    }, 150)
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const products = [
    { name: "Tarefa Contábil", path: "/tarefa-contabil", description: "Gestão de tarefas contábeis" },
    { name: "EnDoc", path: "/endoc", description: "Assinatura eletrônica de documentos" },
    { name: "Comerciou ERP", path: "/comerciou-erp", description: "Sistema de gestão empresarial" },
    { name: "Tráfego Pago", path: "/trafego-pago", description: "Gestão de campanhas digitais" },
    { name: "Supervisão", path: "/supervisao", description: "Monitoramento com IA" },
  ]

  return (
    <header className="fixed top-0 w-full z-50 bg-slate-900/95 backdrop-blur-sm border-b border-cyan-500/20 shadow-lg">
      <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button onClick={handleHomeClick} className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
          <Image src="/images/b7-logo.png" alt="B7 Inovação" width={40} height={40} className="w-10 h-10" />
          <span className="text-xl font-bold text-white">B7 Inovação</span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center space-x-6">
          <button onClick={handleHomeClick} className="text-white hover:text-cyan-400 transition-colors font-medium">
            Home
          </button>

          {/* Products Dropdown */}
          <div ref={dropdownRef} className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <button className="text-white hover:text-cyan-400 transition-colors font-medium flex items-center gap-1 py-2">
              Produtos
              <ChevronDown className={`h-4 w-4 transition-transform ${isProductsOpen ? "rotate-180" : ""}`} />
            </button>

            {isProductsOpen && (
              <div className="absolute top-full left-0 pt-0 w-80">
                <div className="bg-slate-900 backdrop-blur-md border border-cyan-500/30 rounded-xl shadow-2xl overflow-hidden">
                  {products.map((product, index) => (
                    <button
                      key={index}
                      onClick={() => navigateToPage(product.path)}
                      className="w-full text-left px-6 py-4 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 transition-all duration-300 border-b border-slate-700/50 last:border-b-0 group"
                    >
                      <div className="text-white font-semibold mb-1 group-hover:text-cyan-400 transition-colors">
                        {product.name}
                      </div>
                      <div className="text-gray-400 text-sm">{product.description}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => navigateToPage("/squad")}
            className="text-white hover:text-cyan-400 transition-colors font-medium"
          >
            Squad as a Service
          </button>

          <button
            onClick={() => {
              if (window.location.pathname === "/") {
                scrollToSection("contato")
              } else {
                router.push("/#contato")
                setTimeout(() => {
                  const element = document.getElementById("contato")
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" })
                  }
                }, 300)
              }
            }}
            className="text-white hover:text-cyan-400 transition-colors font-medium"
          >
            Contato
          </button>
        </nav>

        {/* CTA Button */}
        <Button
          className="hidden xl:flex bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold px-6 py-2 rounded-full shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
          onClick={() => window.open("https://wa.me/5534997900566", "_blank")}
        >
          Fale com a B7
        </Button>

        {/* Mobile Menu Button */}
        <button className="xl:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="xl:hidden bg-slate-900/98 backdrop-blur-sm border-t border-cyan-500/20 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="flex flex-col p-4">
            <button
              onClick={handleHomeClick}
              className="text-white hover:text-cyan-400 transition-colors font-medium text-left py-3 border-b border-slate-700"
            >
              Home
            </button>

            {/* Mobile Products Section */}
            <div className="py-3 border-b border-slate-700">
              <button
                onClick={() => setIsProductsOpen(!isProductsOpen)}
                className="text-white hover:text-cyan-400 transition-colors font-medium text-left w-full flex items-center justify-between"
              >
                Produtos
                <ChevronDown className={`h-4 w-4 transition-transform ${isProductsOpen ? "rotate-180" : ""}`} />
              </button>

              {isProductsOpen && (
                <div className="mt-2 ml-4 space-y-2">
                  {products.map((product, index) => (
                    <button
                      key={index}
                      onClick={() => navigateToPage(product.path)}
                      className="text-gray-300 hover:text-cyan-400 transition-colors text-left py-2 block w-full"
                    >
                      <div className="font-medium">{product.name}</div>
                      <div className="text-xs text-gray-500">{product.description}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => navigateToPage("/squad")}
              className="text-white hover:text-cyan-400 transition-colors font-medium text-left py-3 border-b border-slate-700"
            >
              Squad as a Service
            </button>

            <button
              onClick={() => {
                if (window.location.pathname === "/") {
                  scrollToSection("contato")
                } else {
                  router.push("/#contato")
                  setTimeout(() => {
                    const element = document.getElementById("contato")
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" })
                    }
                  }, 300)
                }
              }}
              className="text-white hover:text-cyan-400 transition-colors font-medium text-left py-3 border-b border-slate-700"
            >
              Contato
            </button>

            <Button
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold px-6 py-2 rounded-full shadow-lg mt-4"
              onClick={() => {
                setIsMenuOpen(false)
                window.open("https://wa.me/5534997900566", "_blank")
              }}
            >
              Fale com a B7
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
