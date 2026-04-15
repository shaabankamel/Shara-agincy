"use client"

import { useEffect, useState, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Sparkles } from "lucide-react"

function AnimatedCounter({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }
    requestAnimationFrame(step)
  }, [isVisible, end, duration])

  return (
    <span ref={ref} className="text-gradient-gold font-bold text-3xl md:text-4xl lg:text-5xl">
      {count}{suffix}
    </span>
  )
}

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-background">
        {/* Grid pattern */}
        <div className="absolute inset-0 checker-pattern opacity-30" />
        
        {/* Animated gold orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gold/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 py-20 md:py-32">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          {/* Logo */}
          <div className={`mb-8 md:mb-12 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            <div className="relative w-48 h-32 md:w-64 md:h-40 animate-float">
              <Image
                src="/images/shara-logo.png"
                alt="شارة"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
              {/* Glow effect behind logo */}
              <div className="absolute inset-0 bg-gold/20 blur-3xl -z-10" />
            </div>
          </div>

          {/* Badge */}
          <div className={`mb-6 transition-all duration-1000 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-gold text-gold text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              وكالة تسويق رقمي فاخرة
            </span>
          </div>

          {/* Headline */}
          <h1 className={`text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="text-foreground">نحوّل الإعلانات إلى </span>
            <span className="text-gradient-gold">نمو حقيقي</span>
            <br />
            <span className="text-foreground">ومبيعات </span>
            <span className="text-gradient-gold">قابلة للتوسع</span>
          </h1>

          {/* Subheadline */}
          <p className={`text-lg md:text-xl text-muted-foreground max-w-3xl mb-10 leading-relaxed transition-all duration-1000 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            استراتيجيات احترافية لإدارة الحملات الإعلانية، تحسين التحويل، ورفع العائد على الإنفاق الإعلاني
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 mb-16 transition-all duration-1000 delay-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Button 
              size="lg" 
              className="btn-gold-glow text-primary-foreground px-8 py-6 text-lg font-bold rounded-xl group"
              asChild
            >
              <a href="https://wa.me/966115033628" target="_blank" rel="noopener noreferrer">
                ابدأ الآن
                <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-gold/30 text-gold hover:bg-gold/10 px-8 py-6 text-lg font-medium rounded-xl"
              asChild
            >
              <a href="https://wa.me/966115033628" target="_blank" rel="noopener noreferrer">
                احجز استشارة مجانية
              </a>
            </Button>
          </div>

          {/* KPI Stats */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 w-full max-w-3xl transition-all duration-1000 delay-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="glass rounded-2xl p-6 text-center premium-card">
              <AnimatedCounter end={4} suffix="X+" />
              <p className="text-muted-foreground mt-2 text-sm">ROAS متوسط</p>
            </div>
            <div className="glass rounded-2xl p-6 text-center premium-card">
              <AnimatedCounter end={3.2} suffix="%" />
              <p className="text-muted-foreground mt-2 text-sm">CTR متوسط</p>
            </div>
            <div className="glass rounded-2xl p-6 text-center premium-card">
              <span className="text-gradient-gold font-bold text-3xl md:text-4xl lg:text-5xl">
                -<AnimatedCounter end={35} suffix="%" />
              </span>
              <p className="text-muted-foreground mt-2 text-sm">انخفاض CPA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      
      {/* Scroll indicator */}
      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1500 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
        <div className="w-6 h-10 rounded-full border-2 border-gold/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-2.5 bg-gold rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
