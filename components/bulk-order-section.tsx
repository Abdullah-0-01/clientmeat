"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MessageCircle, Crown, PartyPopper, Users, Sparkles, CheckCircle } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

const WHATSAPP_NUMBER = "923226200282"

const features = [
  "Shadi / Wedding Functions",
  "Aqiqah Ceremonies", 
  "Dawat & Family Gatherings",
  "Corporate Events",
  "Catering Orders",
  "Custom Quantity Available"
]

export function BulkOrderSection() {
  const [showOrderForm, setShowOrderForm] = useState(false)
  const [customerName, setCustomerName] = useState("")
  const [phone, setPhone] = useState("")
  const [eventType, setEventType] = useState("")
  const [eventDate, setEventDate] = useState("")
  const [guests, setGuests] = useState("")
  const [requirements, setRequirements] = useState("")
  const [address, setAddress] = useState("")

  const handleSubmitOrder = () => {
    const message = `Assalam o Alaikum! I want to place a BULK ORDER:

*Event Type:* ${eventType}
*Event Date:* ${eventDate}
*Expected Guests:* ${guests}

*Requirements:*
${requirements}

*Customer Details:*
*Name:* ${customerName}
*Phone:* ${phone}
*Delivery Address:* ${address}

Please contact me for pricing and confirmation. JazakAllah!`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, "_blank")
    setShowOrderForm(false)
    setCustomerName("")
    setPhone("")
    setEventType("")
    setEventDate("")
    setGuests("")
    setRequirements("")
    setAddress("")
  }

  const isFormValid = customerName.trim() && phone.trim() && eventType.trim() && requirements.trim() && address.trim()

  return (
    <section id="bulk-order" className="py-20 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center md:text-left">
            {/* VVIP Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-amber-950 rounded-full px-6 py-2 mb-6 shadow-lg" style={{ boxShadow: "0 0 30px rgba(245, 158, 11, 0.5)" }}>
              <Crown className="w-5 h-5" />
              <span className="font-bold tracking-wider">VVIP BULK ORDERS</span>
              <Crown className="w-5 h-5" />
            </div>
            
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
              Bulk Orders
            </h2>
            <h3 className="font-serif text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 font-bold mb-6">
              Shadi, Functions & Events
            </h3>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Special bulk orders for your special occasions. Weddings, Aqeeqa, family gatherings - we provide premium quality mutton in any quantity you need. Custom cuts and special preparations available.
            </p>
            
            {/* Features List */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="text-foreground text-sm">{feature}</span>
                </div>
              ))}
            </div>
            
            <Button 
              onClick={() => setShowOrderForm(true)}
              size="lg"
              className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-amber-950 font-bold px-8 py-6 text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]"
            >
              <PartyPopper className="w-6 h-6 mr-2" />
              Place Bulk Order
            </Button>
          </div>
          
          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border-2 border-amber-500/30 shadow-2xl" style={{ boxShadow: "0 0 60px rgba(245, 158, 11, 0.2)" }}>
              <Image
                src="/images/bulk-order.jpg"
                alt="Bulk Order for Events"
                width={600}
                height={400}
                className="object-cover w-full h-80 md:h-96"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm border border-amber-500/30 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-r from-amber-500 to-yellow-500 p-2 rounded-full">
                    <Users className="w-6 h-6 text-amber-950" />
                  </div>
                  <div>
                    <p className="text-foreground font-bold">50+ Events Served</p>
                    <p className="text-muted-foreground text-sm">Trusted by families across Karachi</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-primary/20 to-red-500/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>

      {/* Order Form Dialog */}
      <Dialog open={showOrderForm} onOpenChange={setShowOrderForm}>
        <DialogContent className="bg-card border-border text-foreground max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              <Crown className="w-6 h-6 text-amber-500" />
              <DialogTitle className="font-serif text-xl text-foreground">Bulk Order Request</DialogTitle>
            </div>
            <DialogDescription className="text-muted-foreground">
              Fill in your event details and we will contact you for pricing
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="bulk-name" className="text-foreground">Full Name *</Label>
                <Input
                  id="bulk-name"
                  placeholder="Your name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bulk-phone" className="text-foreground">Phone Number *</Label>
                <Input
                  id="bulk-phone"
                  type="tel"
                  placeholder="03XX-XXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="event-type" className="text-foreground">Event Type *</Label>
                <Input
                  id="event-type"
                  placeholder="e.g., Wedding, Aqeeqa"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="event-date" className="text-foreground">Event Date</Label>
                <Input
                  id="event-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="guests" className="text-foreground">Expected Guests</Label>
              <Input
                id="guests"
                placeholder="e.g., 100-150 people"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="requirements" className="text-foreground">Requirements *</Label>
              <Textarea
                id="requirements"
                placeholder="Describe what you need: mutton type, quantity, any special cuts, etc."
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground min-h-24"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="bulk-address" className="text-foreground">Delivery Address *</Label>
              <Input
                id="bulk-address"
                placeholder="Full delivery address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="bg-gradient-to-r from-amber-500/20 to-primary/20 rounded-lg p-4 text-sm border border-amber-500/30">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <p className="text-foreground font-medium">VVIP Service</p>
              </div>
              <p className="text-muted-foreground">We will contact you within 2 hours to discuss pricing and confirm your order.</p>
            </div>
            
            <Button 
              onClick={handleSubmitOrder}
              disabled={!isFormValid}
              className="w-full bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-amber-950 font-bold py-6 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Send on WhatsApp
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
