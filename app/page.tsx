import { HeroSection } from "@/components/hero-section"
import { ProductsSection } from "@/components/products-section"
import { HaqeeqaSection } from "@/components/haqeeqa-section"
import { BulkOrderSection } from "@/components/bulk-order-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { LoadingScreen } from "@/components/loading-screen"

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <main className="min-h-screen">
        <HeroSection />
        <ProductsSection />
        <HaqeeqaSection />
        <BulkOrderSection />
        <Footer />
        <WhatsAppButton />
      </main>
    </>
  )
}
