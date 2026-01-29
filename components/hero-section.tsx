"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MessageCircle, ChevronDown, Clock, Truck } from "lucide-react"

const WHATSAPP_NUMBER = "923226200282"

export function HeroSection() {
  const handleOrderNow = () => {
    const message = "Assalam o Alaikum! I want to order from Irfan Meat Shop."
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, "_blank")
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-mutton.jpg"
          alt="Fresh Quality Mutton"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-primary/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Logo */}
        <div className="animate-fade-in opacity-0 mb-6" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
          <div className="relative w-28 h-28 md:w-36 md:h-36 mx-auto drop-shadow-2xl rounded-full overflow-hidden border-4 border-primary/30 bg-background/50 backdrop-blur-sm">
            <Image
              src="/images/logo.png"
              alt="Irfan Meat Shop Logo"
              fill
              className="object-cover scale-110"
              priority
            />
          </div>
        </div>

        <div className="animate-fade-in-up opacity-0" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 leading-tight text-balance">
            Fresh & Quality Mutton
          </h1>
        </div>
        
        <div className="animate-fade-in-up opacity-0" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
          <p className="text-2xl md:text-4xl font-serif text-primary font-bold mb-6">
            Irfan Meat Shop
          </p>
        </div>
        
        <div className="animate-fade-in-up opacity-0" style={{ animationDelay: "0.7s", animationFillMode: "forwards" }}>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed text-pretty">
            Rozana taaza mutton, haqeeqa ka mutton aur bakra available
          </p>
        </div>
        
        <div className="animate-fade-in-up opacity-0" style={{ animationDelay: "0.9s", animationFillMode: "forwards" }}>
          <Button 
            onClick={handleOrderNow}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(185,28,28,0.5)]"
          >
            <MessageCircle className="w-6 h-6 mr-2" />
            Order Now on WhatsApp
          </Button>
        </div>

        {/* Info Badges */}
        <div className="animate-fade-in-up opacity-0 mt-8 flex flex-wrap justify-center gap-3" style={{ animationDelay: "1.1s", animationFillMode: "forwards" }}>
          <div className="flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-amber-500/10 backdrop-blur-sm border border-amber-500/30 rounded-full px-4 py-2">
            <Truck className="w-4 h-4 text-amber-500" />
            <span className="text-sm text-foreground font-medium">Delivery in 1 Hour*</span>
          </div>
          <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm border border-border rounded-full px-4 py-2">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground">9 AM - 4 PM</span>
          </div>
          <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm border border-border rounded-full px-4 py-2">
            <span className="text-sm text-foreground">All Over Karachi</span>
          </div>
          <div className="flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2">
            <span className="text-sm text-primary font-medium">Closed: Tue & Thu</span>
          </div>
        </div>
        <p className="animate-fade-in-up opacity-0 mt-3 text-xs text-muted-foreground" style={{ animationDelay: "1.3s", animationFillMode: "forwards" }}>
          *Delivery time depends on location
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <a href="#products" className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors">
          <span className="text-sm mb-2">Scroll Down</span>
          <ChevronDown className="w-6 h-6" />
        </a>
      </div>
    </section>
  )
}
