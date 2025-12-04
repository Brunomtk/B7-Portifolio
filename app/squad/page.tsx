"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import AnimatedSection from "@/components/animated-section"
import {
  Users,
  Target,
  Zap,
  Code,
  Palette,
  BarChart3,
  CheckCircle2,
  Clock,
  DollarSign,
  Shield,
  Lightbulb,
  Award,
  TrendingUp,
  MessageSquare,
  FileText,
  Calendar,
  ArrowRight,
} from "lucide-react"

export default function SquadPage() {
  const [activeTab, setActiveTab] = useState("alocado")

  const benefits = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Agilidade nas Entregas",
      description: "Metodologia ágil para entregas rápidas e contínuas",
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Foco Total",
      description: "Time dedicado 100% ao seu projeto",
    },
    {
      icon: <MessageSquare className="h-8 w-8" />,
      title: "Comunicação Clara",
      description: "Alinhamento constante e transparência total",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Ownership",
      description: "Equipe com senso de responsabilidade e comprometimento",
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Escalabilidade",
      description: "Soluções que crescem com seu negócio",
    },
    {
      icon: <CheckCircle2 className="h-8 w-8" />,
      title: "Qualidade Garantida",
      description: "Melhores práticas e tecnologias atuais",
    },
  ]

  const teamMembers = [
    {
      icon: <Code className="h-10 w-10" />,
      title: "Desenvolvedores",
      description: "Full-stack, Front-end e Back-end",
      skills: ["React", "Node.js", "TypeScript", "Next.js", "Python"],
    },
    {
      icon: <Palette className="h-10 w-10" />,
      title: "Designers",
      description: "UX/UI e Design de Produto",
      skills: ["Figma", "UI/UX", "Prototipação", "Design System"],
    },
    {
      icon: <BarChart3 className="h-10 w-10" />,
      title: "Gestão de Projeto",
      description: "Product Owners e Scrum Masters",
      skills: ["Scrum", "Kanban", "Roadmap", "Planning"],
    },
    {
      icon: <Shield className="h-10 w-10" />,
      title: "QA & Testes",
      description: "Qualidade e Segurança",
      skills: ["Testes", "Automação", "CI/CD", "Segurança"],
    },
  ]

  const workflowSteps = [
    {
      number: "01",
      title: "Definição do Projeto",
      description: "Entendemos suas necessidades, requisitos e objetivos de negócio",
      icon: <FileText className="h-8 w-8" />,
    },
    {
      number: "02",
      title: "Planejamento",
      description: "Estabelecemos prazos realistas, escopo detalhado e orçamento transparente",
      icon: <Calendar className="h-8 w-8" />,
    },
    {
      number: "03",
      title: "Formação do Squad",
      description: "Montamos o time ideal com os especialistas necessários para seu projeto",
      icon: <Users className="h-8 w-8" />,
    },
    {
      number: "04",
      title: "Execução Ágil",
      description: "Desenvolvimento em sprints com entregas contínuas e feedback constante",
      icon: <Zap className="h-8 w-8" />,
    },
    {
      number: "05",
      title: "Acompanhamento",
      description: "Reuniões regulares, relatórios de progresso e total transparência",
      icon: <BarChart3 className="h-8 w-8" />,
    },
    {
      number: "06",
      title: "Entrega & Suporte",
      description: "Entrega final com documentação completa e suporte contínuo",
      icon: <CheckCircle2 className="h-8 w-8" />,
    },
  ]

  const certifications = [
    { name: "AWS Certified", level: "Solutions Architect" },
    { name: "Google Cloud", level: "Professional" },
    { name: "Scrum Master", level: "Certified" },
    { name: "Azure DevOps", level: "Expert" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <AnimatedSection animation="fade-up">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-block mb-6">
                <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                  Modelo de Trabalho
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Squad as a{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Service
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Times multidisciplinares e autônomos trabalhando com foco total no seu projeto. Agilidade, qualidade e
                transparência em cada entrega.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
                  onClick={() => window.open("https://wa.me/5534997900566", "_blank")}
                >
                  Monte seu Squad <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 font-semibold px-8 py-6 text-lg rounded-full bg-transparent"
                  onClick={() => {
                    document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth" })
                  }}
                >
                  Como Funciona
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* What is Squad Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <AnimatedSection animation="fade-up">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  O que é{" "}
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    Squad as a Service?
                  </span>
                </h2>
                <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                  <p>
                    <strong className="text-white">Squad as a Service</strong> é um modelo de contratação onde você tem
                    acesso a um time multidisciplinar e autônomo, inspirado em metodologias ágeis, criado para atuar de
                    forma focada em um projeto ou produto específico.
                  </p>
                  <p>
                    Reúne profissionais de diferentes áreas — como{" "}
                    <strong className="text-cyan-400">desenvolvimento</strong>,{" "}
                    <strong className="text-cyan-400">design</strong> e{" "}
                    <strong className="text-cyan-400">gestão</strong> — que trabalham juntos de ponta a ponta para
                    entregar valor com agilidade e qualidade.
                  </p>
                  <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-6 mt-8">
                    <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                      <Target className="h-6 w-6 text-cyan-400 mr-3" />
                      Objetivo Principal
                    </h3>
                    <p className="text-gray-300">
                      Dar mais velocidade às entregas, reduzir dependências entre equipes, melhorar a comunicação e
                      garantir que o projeto seja executado com clareza de responsabilidades e{" "}
                      <strong className="text-cyan-400">senso de ownership</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <Card
                    key={index}
                    className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
                  >
                    <CardContent className="p-6">
                      <div className="text-cyan-400 mb-4">{benefit.icon}</div>
                      <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                      <p className="text-gray-400 text-sm">{benefit.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Work Model Section */}
      <section id="como-funciona" className="py-20 px-4 bg-slate-800/30">
        <div className="container mx-auto">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Nosso{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Modelo de Trabalho
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Flexibilidade e transparência em cada etapa do projeto
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              <Card
                className={`cursor-pointer transition-all duration-300 ${
                  activeTab === "alocado"
                    ? "bg-slate-800 border-cyan-500 shadow-lg shadow-cyan-500/20"
                    : "bg-slate-800/50 border-slate-700 hover:border-cyan-500/50"
                }`}
                onClick={() => setActiveTab("alocado")}
              >
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-3 rounded-xl mr-4">
                      <Clock className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">Horas Alocadas</h3>
                      <p className="text-gray-400">Time dedicado ao seu projeto</p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-200">Equipe totalmente dedicada e focada</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-200">Flexibilidade para ajustes durante o projeto</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-200">Controle total sobre horas e recursos</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-200">Ideal para projetos de longo prazo</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card
                className={`cursor-pointer transition-all duration-300 ${
                  activeTab === "projeto"
                    ? "bg-slate-800 border-cyan-500 shadow-lg shadow-cyan-500/20"
                    : "bg-slate-800/50 border-slate-700 hover:border-cyan-500/50"
                }`}
                onClick={() => setActiveTab("projeto")}
              >
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-3 rounded-xl mr-4">
                      <DollarSign className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">Horas por Projeto</h3>
                      <p className="text-gray-400">Escopo fechado e previsível</p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-200">Escopo, prazo e orçamento definidos</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-200">Previsibilidade total de custos</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-200">Entregas em marcos bem definidos</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-200">Ideal para projetos com escopo claro</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">Como Garantimos o Sucesso</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FileText className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">1. Definição Clara</h4>
                    <p className="text-gray-400">Projeto, requisitos e objetivos bem documentados</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calendar className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">2. Planejamento</h4>
                    <p className="text-gray-400">Prazo e orçamento estabelecidos com transparência</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <TrendingUp className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">3. Execução</h4>
                    <p className="text-gray-400">Previsibilidade e controle durante toda a execução</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Nosso{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Processo
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Um fluxo de trabalho estruturado e transparente do início ao fim
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {workflowSteps.map((step, index) => (
                <Card
                  key={index}
                  className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start mb-4">
                      <div className="text-6xl font-bold text-cyan-500/20 mr-4">{step.number}</div>
                      <div className="text-cyan-400 mt-2">{step.icon}</div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-gray-400">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="container mx-auto">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Nosso{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Time</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Desenvolvedores certificados, experientes e reconhecidos no mercado
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {teamMembers.map((member, index) => (
                <Card
                  key={index}
                  className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
                >
                  <CardContent className="p-6">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 w-16 h-16 rounded-xl flex items-center justify-center mb-4">
                      {member.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{member.title}</h3>
                    <p className="text-gray-400 mb-4">{member.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 px-3 py-1 rounded-full text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
              <CardContent className="p-8">
                <div className="flex items-center justify-between flex-wrap gap-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 flex items-center">
                      <Award className="h-8 w-8 text-cyan-400 mr-3" />
                      Certificações e Reconhecimento
                    </h3>
                    <p className="text-gray-400">
                      Aplicamos as melhores práticas e tecnologias atuais para garantir soluções robustas, escaláveis e
                      seguras
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {certifications.map((cert, index) => (
                      <div
                        key={index}
                        className="bg-slate-700/50 border border-cyan-500/30 rounded-lg p-4 text-center min-w-[140px]"
                      >
                        <div className="text-cyan-400 font-bold text-lg">{cert.name}</div>
                        <div className="text-gray-400 text-sm">{cert.level}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <AnimatedSection animation="fade-up">
            <Card className="bg-slate-800 border-cyan-500/30">
              <CardContent className="p-12 text-center">
                <Lightbulb className="h-16 w-16 text-cyan-400 mx-auto mb-6" />
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Pronto para Começar seu Projeto?</h2>
                <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                  Monte seu squad personalizado e tenha um time de especialistas dedicado ao sucesso do seu projeto
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
                    onClick={() => window.open("https://wa.me/5534997900566", "_blank")}
                  >
                    Falar com Especialista <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 font-semibold px-8 py-6 text-lg rounded-full bg-transparent"
                    onClick={() => (window.location.href = "mailto:contato@b7inovacao.com")}
                  >
                    Enviar E-mail
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  )
}
