"use client"

import { MessageCircle } from "lucide-react"

const WHATSAPP_NUMBER = "923226200282"

export function WhatsAppButton() {
  const handleClick = () => {
    const message = "Assalam o Alaikum! I want to order from Irfan Meat Shop."
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, "_blank")
  }

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg transition-all duration-300 hover:scale-110 animate-pulse-glow"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white fill-white" />
    </button>
  )
}
