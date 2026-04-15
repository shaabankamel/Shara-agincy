"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowLeft, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 md:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-background to-background" />
      
      {/* Animated orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gold/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Checker pattern */}
      <div className="absolute inset-0 checker-pattern opacity-10" />
      
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Badge */}
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-gold text-gold text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              ابدأ رحلة النمو
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 leading-tight">
            <span className="text-foreground">جاهز تضاعف نمو </span>
            <br className="hidden md:block" />
            <span className="text-gradient-gold">علامتك التجارية؟</span>
          </h2>

          {/* Subtext */}
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            احجز استشارتك المجانية الآن واكتشف كيف يمكننا مساعدتك في تحقيق نتائج استثنائية
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button 
              size="lg" 
              className="btn-gold-glow animate-pulse-gold text-primary-foreground px-10 py-7 text-xl font-bold rounded-2xl group"
              asChild
            >
              <a href="https://wa.me/966115033628" target="_blank" rel="noopener noreferrer">
                ابدأ الآن
                <ArrowLeft className="w-6 h-6 mr-2 group-hover:-translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-gold/30 text-gold hover:bg-gold/10 px-10 py-7 text-xl font-medium rounded-2xl"
              asChild
            >
              <a href="https://wa.me/966115033628" target="_blank" rel="noopener noreferrer">
                تواصل معنا
              </a>
            </Button>
          </div>

          {/* Trust elements */}
          <div className={`flex flex-col md:flex-row items-center justify-center gap-6 text-muted-foreground text-sm transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>استشارة مجانية</span>
            </div>
            <div className="hidden md:block w-1 h-1 rounded-full bg-muted-foreground" />
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>بدون التزام</span>
            </div>
            <div className="hidden md:block w-1 h-1 rounded-full bg-muted-foreground" />
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>رد خلال 24 ساعة</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
