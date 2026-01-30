"use client"

import { ProductCard } from "@/components/product-card"
import { Truck, Clock } from "lucide-react"

const products = [
  {
    name: "Shoulder",
    description: "Perfect Shoulder pieces for delicious  Bbq and other dishes. Fresh daily cuts for authentic taste.",
    image: "/images/shoulder.jpeg",
  },
  {
    name: "Chest",
    description: "Premium Chest cubes ideal for  karahi and other dishes. Tender and flavorful.",
    image: "/images/chest.jpeg",
  },
  {
    name: "MixBoti",
    description: "Fresh mutton MixBoti perfect for Salan, Biryani, and Pulao . Finely ground quality meat.",
    image: "/images/mixboti.jpeg",
  },
  {
    name: "Leg",
    description: "Clean, lean Leg meat for any recipe. Easy to cook and perfect for every dish.",
    image: "/images/leg.jpeg",
  },
  {
    name: "Neck",
    description: "Whole Neck piece perfect for roasting and special dawats. Premium quality Neck.",
    image: "/images/neck.jpeg",
  },
  {
    name: "Ribs",
    description: "Juicy rack ribs perfect for grilling and BBQ. Best quality with perfect marbling",
    image: "/images/ribs.png",
  },
  // {
  //   name: "Mutton Raan",
  //   description: "Whole leg piece perfect for roasting and special dawats. Premium quality raan.",
  //   image: "/images/mutton-raan.jpg",
  // },
  // {
  //   name: "Mutton Nalli",
  //   description: "Bone marrow pieces for rich and flavorful nihari and paya. Traditional favorite.",
  //   image: "/images/mutton-nalli.jpg",
  // },
  // {
  //   name: "Mutton Paya",
  //   description: "Fresh trotters for authentic paya soup. Clean and ready to cook.",
  //   image: "/images/mutton-paya.jpg",
  // },
  // {
  //   name: "Mutton Kaleji",
  //   description: "Fresh liver for kaleji fry and masala preparations. Rich in iron and protein.",
  //   image: "/images/mutton-kaleji.jpg",
  // },
  // {
  //   name: "Mutton Maghaz",
  //   description: "Delicate brain for special preparations. A traditional delicacy loved by many.",
  //   image: "/images/mutton-maghaz.jpg",
  // },
  // {
  //   name: "Mutton Gurda",
  //   description: "Fresh kidneys for gurda kapura and masala dishes. Premium quality organ meat.",
  //   image: "/images/mutton-gurda.jpg",
  // },
  // {
  //   name: "Mutton Ojri",
  //   description: "Fresh tripe for traditional ojri recipes. Cleaned and ready to cook.",
  //   image: "/images/mutton-ojri.jpg",
  // },
  // {
  //   name: "Kata Kat Mix",
  //   description: "Special mix of brain, liver, heart for authentic tawa kata kat. Complete masala ready.",
  //   image: "/images/mutton-katakit.jpg",
  // },
  // {
  //   name: "Mutton Rawaz",
  //   description: "Fresh goat meat & rawaz  with authentic taste. Traditional quality you can trust.",
  //   image: "/images/bakra-mutton.jpg",
  // },
]

export function ProductsSection() {
  return (
    <section id="products" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Our Products
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
            Fresh quality mutton cuts delivered to your doorstep. Select your favorite and order directly on WhatsApp.
          </p>
          
          {/* Delivery Info Banner */}
          <div className="inline-flex flex-wrap justify-center items-center gap-4 bg-gradient-to-r from-amber-500/20 via-primary/10 to-amber-500/20 border border-amber-500/30 rounded-full px-6 py-3">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-amber-500" />
              <span className="text-foreground font-medium">Delivery within 1 hour</span>
            </div>
            <span className="text-muted-foreground hidden sm:inline">|</span>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-500" />
              <span className="text-muted-foreground">*Depends on location</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={product.name}
              className="opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
