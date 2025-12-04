"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Smartphone, Database, Cloud, Settings } from "lucide-react"

const techCategories = [
  {
    icon: Code,
    title: "Linguagens de Programação",
    technologies: ["Java", "Python", "JavaScript (Node.js, React.js, Angular)", "PHP", "C#"],
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Smartphone,
    title: "Desenvolvimento Mobile",
    technologies: ["Swift (iOS)", "Kotlin (Android)", "React Native", "Flutter"],
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Database,
    title: "Banco de Dados",
    technologies: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Cloud,
    title: "Infraestrutura e DevOps",
    technologies: ["Docker", "Kubernetes", "AWS", "Azure", "Google Cloud"],
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Settings,
    title: "Metodologias",
    technologies: ["Scrum", "Kanban", "DevOps", "Desenvolvimento Ágil"],
    color: "from-blue-500 to-cyan-500",
  },
]

export default function TechnologiesSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 mb-4">Tecnologias</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Principais Tecnologias Utilizadas</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Trabalhamos com as tecnologias mais modernas e confiáveis do mercado para entregar soluções robustas.
          </p>
        </div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {techCategories.map((category, index) => (
            <Card
              key={index}
              className="group bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-2"
            >
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color}`}>
                    <category.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-2">
                  {category.technologies.map((tech, techIndex) => (
                    <div
                      key={techIndex}
                      className="bg-slate-700/50 rounded-lg px-3 py-2 text-gray-300 text-sm hover:bg-slate-700 transition-colors"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
