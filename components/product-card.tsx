"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MessageCircle, Sparkles } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

interface ProductCardProps {
  name: string
  description: string
  image: string
  isHaqeeqa?: boolean
  isFullBakra?: boolean
}

const WHATSAPP_NUMBER = "923226200282"

export function ProductCard({ name, description, image, isHaqeeqa = false, isFullBakra = false }: ProductCardProps) {
  const [selectedQty, setSelectedQty] = useState<string>("1")
  const [customQty, setCustomQty] = useState<string>("")
  const [showOrderForm, setShowOrderForm] = useState(false)
  const [customerName, setCustomerName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [area, setArea] = useState("")

  const quantities = isFullBakra ? ["10", "15", "20"] : ["0.5", "1", "2"]

  const handleBuyClick = () => {
    setShowOrderForm(true)
  }

  const handleSubmitOrder = () => {
    const quantity = customQty || selectedQty
    const type = isHaqeeqa ? "Haqeeqa" : "Premium"
    const unit = isFullBakra ? "kg (Full Bakra)" : "kg"
    
    const message = `Assalam o Alaikum! I want to order:

*Product:* ${name}
*Quantity:* ${quantity} ${unit}
*Type:* ${type}

*Customer Details:*
*Name:* ${customerName}
*Phone:* ${phone}
*Area:* ${area}
*Full Address:* ${address}

Please confirm availability and price. JazakAllah!`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, "_blank")
    setShowOrderForm(false)
    setCustomerName("")
    setPhone("")
    setAddress("")
    setArea("")
  }

  const isFormValid = customerName.trim() && phone.trim() && address.trim() && area.trim() && (customQty || selectedQty)

  return (
    <>
      <div className={`group relative overflow-hidden rounded-xl bg-card border transition-all duration-500 hover:shadow-[0_0_30px_rgba(185,28,28,0.2)] ${isHaqeeqa ? "border-amber-500/50 hover:border-amber-500" : "border-border hover:border-primary/50"}`}>
        {/* Premium Badge - Golden Shining */}
        <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-amber-950 px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
          <Sparkles className="w-3 h-3" />
          <span>PREMIUM</span>
        </div>

        <div className="relative h-48 overflow-hidden">
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
          {isHaqeeqa && (
            <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 px-3 py-1 rounded-full text-xs font-bold text-amber-950 shadow-lg" style={{ boxShadow: "0 0 20px rgba(245, 158, 11, 0.6)" }}>
              AAQEEQA
            </div>
          )}
          {isFullBakra && (
            <div className="absolute bottom-3 right-3 bg-gradient-to-r from-red-600 via-red-500 to-red-600 px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg">
              FULL BAKRA
            </div>
          )}
        </div>
        
        <div className="p-5">
          <h3 className="text-xl font-serif font-bold text-foreground mb-2">{name}</h3>
          <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{description}</p>
          
          <div className="mb-4">
            <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">
              Select Quantity ({isFullBakra ? "kg approx" : "kg"})
            </p>
            <div className="flex gap-2 flex-wrap">
              {quantities.map((qty) => (
                <button
                  key={qty}
                  onClick={() => {
                    setSelectedQty(qty)
                    setCustomQty("")
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    selectedQty === qty && !customQty
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-secondary text-secondary-foreground hover:bg-primary/20"
                  }`}
                >
                  {qty} kg
                </button>
              ))}
            </div>
            <div className="mt-3">
              <Input
                type="number"
                placeholder="Custom kg..."
                value={customQty}
                onChange={(e) => {
                  setCustomQty(e.target.value)
                  if (e.target.value) setSelectedQty("")
                }}
                min="0.1"
                step="0.1"
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
          
          <Button 
            onClick={handleBuyClick}
            className="w-full font-semibold py-6 transition-all duration-300 bg-primary hover:bg-primary/90 text-primary-foreground hover:shadow-[0_0_20px_rgba(185,28,28,0.4)]"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Buy Now
          </Button>
        </div>
      </div>

      {/* Order Form Dialog */}
      <Dialog open={showOrderForm} onOpenChange={setShowOrderForm}>
        <DialogContent className="bg-card border-border text-foreground max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl text-foreground">Order Details</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Fill in your details to complete order for <span className="text-primary font-semibold">{name}</span> ({customQty || selectedQty} kg)
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground">Full Name *</Label>
              <Input
                id="name"
                placeholder="Your name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-foreground">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="03XX-XXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="area" className="text-foreground">Area / Location *</Label>
              <Input
                id="area"
                placeholder="e.g., DHA Phase 5, Gulshan"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="address" className="text-foreground">Full Address *</Label>
              <Input
                id="address"
                placeholder="House/Flat no, Street, Block"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="bg-gradient-to-r from-amber-500/20 to-primary/20 rounded-lg p-3 text-sm border border-amber-500/30">
              <p className="text-foreground font-medium">Delivery within 1 hour*</p>
              <p className="text-muted-foreground text-xs mt-1">*Depends on location - All over Karachi</p>
            </div>
            
            <Button 
              onClick={handleSubmitOrder}
              disabled={!isFormValid}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Send Order on WhatsApp
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
