"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(() => {
        setIsLoading(false)
      }, 500)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "0.5s" }} />
      </div>

      {/* Logo */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative w-40 h-40 md:w-52 md:h-52 animate-pulse-glow rounded-full overflow-hidden border-4 border-primary/30 bg-background/50 backdrop-blur-sm">
          <Image
            src="/images/logo.png"
            alt="Irfan Meat Shop Logo"
            fill
            className="object-cover drop-shadow-2xl scale-110"
            priority
          />
        </div>

        {/* Loading Text */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <p className="text-xl md:text-2xl font-serif text-foreground font-bold">
            Irfan Meat Shop
          </p>
          
          {/* Loading Dots */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
          
          <p className="text-sm text-muted-foreground mt-2">
            Loading fresh quality...
          </p>
        </div>
      </div>
    </div>
  )
}
