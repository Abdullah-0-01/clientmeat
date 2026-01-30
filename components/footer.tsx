"use client"

import { Phone, MapPin, Clock, Truck, Calendar } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Logo & Name */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-2xl font-bold text-primary mb-2">Irfan Meat Shop</h3>
            <p className="text-muted-foreground mb-4">Fresh & Quality Mutton</p>
            <p className="text-foreground text-sm">
              Rozana taaza mutton aur bakra available.
              Haqeeqa special bhi milta hai!
            </p>
          </div>

          {/* Shop Timing */}
          <div className="text-center">
            <h4 className="font-semibold text-foreground mb-4 flex items-center justify-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Shop Timing
            </h4>
            <div className="space-y-2 text-muted-foreground">
              <p className="text-lg font-semibold text-foreground">
                Subah 9:00 AM - Shaam 4:00 PM
              </p>
              <div className="flex items-center justify-center gap-2 text-primary">
                <Calendar className="w-4 h-4" />
                <span className="font-medium">Tuesday & Wednesday - CLOSED</span>
              </div>
            </div>
          </div>

          {/* Contact & Delivery */}
          <div className="text-center md:text-right">
            <h4 className="font-semibold text-foreground mb-4">Contact & Delivery</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-center md:justify-end gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-foreground font-semibold">0322-6200282</span>
              </div>
              <div className="flex items-center justify-center md:justify-end gap-3 text-muted-foreground">
                <Truck className="w-5 h-5 text-primary" />
                <span>Delivery All Over Karachi</span>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Gulshan+Iqbal+Block+6+Zehra+Square+Near+Nipa+Flyover+Karachi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-end gap-3 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              >
                <MapPin className="w-6 h-6 text-primary shrink-0 " />
                <span className="text-sm md:text-base font-medium">
                  Gulshan Iqbal Block 6, Shop A12, Zehra Square
                  <br className="hidden md:block" />
                  Near Nipa Flyover, Karachi
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Closed Days Notice */}
        <div className="mt-8 bg-primary/10 border border-primary/20 rounded-lg p-4 text-center">
          <p className="text-foreground">
            <span className="font-semibold text-primary">Note:</span> Shop band rehti hai
            <span className="font-bold text-primary"> Tuesday </span> aur
            <span className="font-bold text-primary"> Wednesday </span> ko.
          </p>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            2026 Irfan Meat Shop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
