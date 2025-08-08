"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, Phone, X } from 'lucide-react'
import { cn } from "@/lib/utils"

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  const linkClass =
    "text-sm font-semibold text-white/90 hover:text-emerald-300 transition-all duration-300 hover:scale-105 relative group"

  const NavLinks = ({ onClick }: { onClick?: () => void }) => (
    <>
      <a href="#about" className={linkClass} onClick={onClick}>
        About
        <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-emerald-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
      </a>
      <a href="#services" className={linkClass} onClick={onClick}>
        Services
        <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-emerald-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
      </a>
      <a href="#contact" className={linkClass} onClick={onClick}>
        Contact
        <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-emerald-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
      </a>
    </>
  )

  return (
    <header className="sticky top-0 z-50">
      <div
        className={cn(
          "h-16 w-full border-b border-white/20",
          "bg-gradient-to-r from-black/60 via-black/50 to-black/60 backdrop-blur-xl shadow-xl"
        )}
      >
        <div className="max-w-6xl mx-auto h-full px-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-3 group hover:scale-105 transition-transform duration-300">
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-400/50 to-emerald-600/50 rounded-full opacity-0 group-hover:opacity-100 blur transition-opacity duration-300"></div>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kadesmobile.jpg-scxW41uwz2ikUUzUCIvIURiBv3XwOs.jpeg"
                alt="Kade's Mobile Detailing logo"
                width={40}
                height={40}
                className="relative rounded-full shadow-lg border border-white/30"
              />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-white text-lg tracking-tight">
                Kade's Mobile Detailing
              </span>
              <div className="text-xs text-emerald-300 font-medium">
                San Diego's Best
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLinks />
          </nav>

          {/* Desktop CTA & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            {/* Desktop Call Button */}
            <div className="hidden sm:block">
              <a
                href="tel:16197877150"
                className="group relative px-6 py-2.5 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5 "
              >
                <div className="absolute inset-0  transition-all duration-300"></div>
                <div className="absolute inset-0  transition-all duration-300"></div>
                <div className="relative flex items-center gap-2 text-white font-semibold">
                  <Phone className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                  Call Now
                </div>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 hover:border-emerald-400/50 backdrop-blur-sm transition-all duration-300 hover:scale-105"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? (
                <X className="w-5 h-5 text-white" />
              ) : (
                <Menu className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {open && (
          <div className="md:hidden border-t border-white/20 bg-gradient-to-b from-black/80 to-black/90 backdrop-blur-xl shadow-2xl">
            <div className="max-w-6xl mx-auto px-4 py-6">
              {/* Mobile Navigation Links */}
              <div className="flex flex-col gap-4 mb-6">
                <NavLinks onClick={() => setOpen(false)} />
              </div>
              
              {/* Mobile Call Button */}
              <div className="pt-4 border-t border-white/20">
                <a 
                  href="tel:16197877150"
                  className="group relative flex items-center justify-center gap-3 w-full px-6 py-3 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-500/30"
                  onClick={() => setOpen(false)}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-600 group-hover:from-emerald-400 group-hover:to-emerald-500 transition-all duration-300"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-white/20 group-hover:via-white/20 group-hover:to-white/30 transition-all duration-300"></div>
                  <div className="relative flex items-center gap-3 text-white font-bold text-lg">
                    <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                    Call (619) 787-7150
                  </div>
                </a>
              </div>

              {/* Mobile Trust Indicators */}
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex flex-wrap justify-center gap-4 text-xs">
                  <div className="flex items-center gap-1 text-emerald-300">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                    <span>Licensed & Insured</span>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-300">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                    <span>100+ 5-Star Reviews</span>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-300">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                    <span>We Come To You</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}