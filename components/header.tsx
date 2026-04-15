"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "الخدمات", href: "#services" },
  { label: "المنهجية", href: "#framework" },
  { label: "النتائج", href: "#results" },
  { label: "قصص النجاح", href: "#case-studies" },
  { label: "آراء العملاء", href: "#testimonials" }
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'py-3 glass shadow-lg' : 'py-6 bg-transparent'
    }`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="relative w-24 h-10 md:w-32 md:h-12">
            <Image
              src="/images/shara-logo.png"
              alt="شارة"
              fill
              className="object-contain"
              priority
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-foreground/80 hover:text-gold transition-colors duration-300 text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button className="btn-gold-glow text-primary-foreground px-6 py-2.5 font-bold rounded-xl" asChild>
              <a href="https://wa.me/966115033628" target="_blank" rel="noopener noreferrer">
                ابدأ الآن
              </a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ${
          isMobileMenuOpen ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'
        }`}>
          <nav className="flex flex-col gap-4 pb-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-foreground/80 hover:text-gold transition-colors duration-300 font-medium py-2"
              >
                {item.label}
              </a>
            ))}
            <Button className="btn-gold-glow text-primary-foreground px-6 py-3 font-bold rounded-xl mt-4" asChild>
              <a href="https://wa.me/966115033628" target="_blank" rel="noopener noreferrer">
                ابدأ الآن
              </a>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}
