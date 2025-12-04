"use client"

import { useEffect, useState } from "react"

export default function Loading() {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => setIsVisible(false), 500)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 150)

    return () => clearInterval(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 text-center space-y-8">
        {/* Logo Animation */}
        <div className="flex items-center justify-center space-x-3 mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center animate-spin-slow">
            <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center">
              <span className="text-cyan-400 font-bold text-xl">B7</span>
            </div>
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-white animate-fade-in">B7 Inovação</h1>
            <p className="text-cyan-400 text-sm animate-fade-in-delay">Tecnologia sob medida</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-80 mx-auto space-y-4">
          <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
            </div>
          </div>

          {/* Progress Text */}
          <div className="flex justify-between text-sm text-gray-400">
            <span>Carregando...</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>

        {/* Loading Messages */}
        <div className="space-y-2 h-12">
          {progress < 30 && <p className="text-gray-300 animate-fade-in">Inicializando sistemas...</p>}
          {progress >= 30 && progress < 60 && <p className="text-gray-300 animate-fade-in">Carregando portfólio...</p>}
          {progress >= 60 && progress < 90 && (
            <p className="text-gray-300 animate-fade-in">Preparando experiência...</p>
          )}
          {progress >= 90 && <p className="text-cyan-400 animate-fade-in font-semibold">Quase pronto!</p>}
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-cyan-400/30 rounded-full animate-float"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 2) * 40}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + i * 0.5}s`,
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  )
}
