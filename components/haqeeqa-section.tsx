"use client"

import { ProductCard } from "@/components/product-card"
import { Shield, CheckCircle, Award, Sparkles } from "lucide-react"

const haqeeqaProducts = [
  {
    name: "Full Bakra",
    description:
      "Complete whole goat for Aqiqah, weddings. Custom weight available. Premium authentic quality guaranteed.",
    image: "/images/full-bakra.jpg",
    isHaqeeqa: true,
    isFullBakra: true,
  },
]

export function HaqeeqaSection() {
  return (
    <section id="haqeeqa" className="relative overflow-hidden py-20 px-4">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          {/* VIP Badge */}
          <div
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-amber-950 rounded-full px-6 py-2 mb-6 shadow-lg"
            style={{ boxShadow: "0 0 30px rgba(245, 158, 11, 0.5)" }}
          >
            <Sparkles className="w-5 h-5" />
            <span className="font-bold tracking-wider">VVIP SELECTION</span>
            <Sparkles className="w-5 h-5" />
          </div>

          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">
          Full Bakra For Aqiqah Available
          </h2>

          <h3 className="font-serif text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 mb-6">
            Mutton & Full Bakra
          </h3>

          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed mb-8">
            <span className="text-foreground font-semibold">
              Aqiqah ka mutton aur Full Bakra dono available hain.
            </span>
            <br />
            Premium quality with complete authenticity and trust.
          </p>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2 rounded-full px-4 py-2 border border-amber-500/30 bg-amber-500/10">
              <CheckCircle className="w-5 h-5 text-amber-500" />
              <span>100% Authentic</span>
            </div>
            <div className="flex items-center gap-2 rounded-full px-4 py-2 border border-amber-500/30 bg-amber-500/10">
              <Shield className="w-5 h-5 text-amber-500" />
              <span>Verified Quality</span>
            </div>
            <div className="flex items-center gap-2 rounded-full px-4 py-2 border border-amber-500/30 bg-amber-500/10">
              <Award className="w-5 h-5 text-amber-500" />
              <span>Premium Grade</span>
            </div>
          </div>
        </div>

        {/* PRODUCTS — CENTERED */}
        {/* <div className="grid grid-cols-1 place-items-center">
          {haqeeqaProducts.map((product, index) => (
            <div
              key={product.name}
              className="w-full max-w-md opacity-0 animate-fade-in-up"
              style={{
                animationDelay: `${index * 200}ms`,
                animationFillMode: "forwards",
              }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div> */}
      </div>
    </section>
  )
}
