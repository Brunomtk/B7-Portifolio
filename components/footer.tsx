"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react"

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer id="contato" className="bg-gradient-to-b from-slate-900 to-black border-t border-slate-800">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Image src="/images/b7-logo.png" alt="B7 Inovação" width={40} height={40} className="w-10 h-10" />
              <span className="text-2xl font-bold text-white">B7 Inovação</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Somos uma agência diferente de tudo que você já viu no mercado. Nosso compromisso é com a entrega dos
              projetos e que eles gerem resultados para os nossos clientes.
            </p>
            <div className="flex space-x-4">
              <Button
                size="sm"
                variant="outline"
                className="border-slate-600 text-gray-400 hover:border-cyan-500 hover:text-cyan-400 bg-transparent"
              >
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-slate-600 text-gray-400 hover:border-cyan-500 hover:text-cyan-400 bg-transparent"
              >
                <Instagram className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-slate-600 text-gray-400 hover:border-cyan-500 hover:text-cyan-400 bg-transparent"
              >
                <Facebook className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Links Rápidos</h3>
            <nav className="flex flex-col space-y-3">
              <button
                onClick={() => scrollToSection("home")}
                className="text-gray-400 hover:text-cyan-400 transition-colors text-left"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("servicos")}
                className="text-gray-400 hover:text-cyan-400 transition-colors text-left"
              >
                Nossos Produtos
              </button>
              <button
                onClick={() => scrollToSection("projetos")}
                className="text-gray-400 hover:text-cyan-400 transition-colors text-left"
              >
                Projetos
              </button>
              <Link href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                Blog
              </Link>
            </nav>
          </div>

          {/* Products */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Nossos Produtos</h3>
            <nav className="flex flex-col space-y-3">
              <Link href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                Tarefa Contábil
              </Link>
              <Link href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                EnDoc
              </Link>
              <Link href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                Comerciou ERP
              </Link>
              <Link href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                Tráfego Pago
              </Link>
              <Link href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                Supervisão
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Contato</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-5 w-5 text-cyan-400" />
                <span>contato@b7inovacao.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-5 w-5 text-cyan-400" />
                <span>(34) 99790-0566</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="h-5 w-5 text-cyan-400" />
                <span>Av. Afonso Pena, 2400 - Centro, Uberlândia - MG</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 py-12">
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl p-8 text-center border border-cyan-500/20">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Impulsione seu negócio!</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Entre em contato conosco e descubra como nossas soluções podem transformar seus processos e acelerar seus
              resultados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Seu melhor e-mail"
                className="bg-slate-800 border-slate-600 text-white placeholder-gray-400 focus:border-cyan-500"
              />
              <Button
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold px-8 whitespace-nowrap"
                onClick={() => window.open("https://wa.me/5534997900566", "_blank")}
              >
                Fale Conosco
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} B7 Inovação. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                Termos de Uso
              </Link>
              <Link href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                Política de Privacidade
              </Link>
              <Link href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                LGPD
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
