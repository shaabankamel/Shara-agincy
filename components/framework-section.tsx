"use client"

import { useEffect, useRef, useState } from "react"
import { 
  Search, 
  FileText, 
  Eye, 
  MousePointerClick, 
  Target, 
  RefreshCw, 
  Heart, 
  BarChart3, 
  TrendingUp, 
  Brain 
} from "lucide-react"

const steps = [
  { icon: Search, title: "التحليل", subtitle: "Analysis" },
  { icon: FileText, title: "صفحة البيع", subtitle: "Landing Page" },
  { icon: Eye, title: "الوعي", subtitle: "Awareness" },
  { icon: MousePointerClick, title: "الزيارات", subtitle: "Traffic" },
  { icon: Target, title: "التحويل", subtitle: "Conversion" },
  { icon: RefreshCw, title: "إعادة الاستهداف", subtitle: "Retargeting" },
  { icon: Heart, title: "الولاء", subtitle: "Retention" },
  { icon: BarChart3, title: "التتبع", subtitle: "Tracking" },
  { icon: TrendingUp, title: "التوسع", subtitle: "Scaling" },
  { icon: Brain, title: "AI + SEO + GEO", subtitle: "Advanced" }
]

export function FrameworkSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(-1)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Animate steps sequentially
          steps.forEach((_, index) => {
            setTimeout(() => setActiveStep(index), index * 200)
          })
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
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal to-background" />
      
      {/* Geometric patterns */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-block px-4 py-1.5 rounded-full glass-gold text-gold text-sm font-medium mb-6">
            منهجية شارة
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">إطار عمل </span>
            <span className="text-gradient-gold">SHARA</span>
            <span className="text-foreground"> للنمو</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            خطوات مدروسة ومجرّبة لتحقيق نتائج استثنائية في حملاتك التسويقية
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block">
          {/* Connection line */}
          <div className="relative h-1 bg-muted rounded-full mb-8 mx-12">
            <div 
              className="absolute inset-y-0 right-0 bg-gradient-to-l from-gold via-gold to-gold-dark rounded-full transition-all duration-[3000ms] ease-out"
              style={{ width: activeStep >= 0 ? `${((activeStep + 1) / steps.length) * 100}%` : '0%' }}
            />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-10 gap-2">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = index <= activeStep

              return (
                <div
                  key={step.title}
                  className={`flex flex-col items-center transition-all duration-500 ${
                    isActive ? 'opacity-100 translate-y-0' : 'opacity-30 translate-y-4'
                  }`}
                >
                  {/* Node */}
                  <div className={`relative w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                    isActive ? 'bg-gold text-primary-foreground shadow-lg shadow-gold/30' : 'bg-muted text-muted-foreground'
                  }`}>
                    <Icon className="w-7 h-7" />
                    {isActive && (
                      <div className="absolute inset-0 rounded-2xl bg-gold/30 blur-xl animate-pulse" />
                    )}
                  </div>
                  
                  {/* Label */}
                  <div className="mt-4 text-center">
                    <p className={`font-bold text-sm transition-colors duration-500 ${
                      isActive ? 'text-gold' : 'text-muted-foreground'
                    }`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {step.subtitle}
                    </p>
                  </div>
                  
                  {/* Step number */}
                  <div className={`mt-3 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${
                    isActive ? 'bg-gold/20 text-gold' : 'bg-muted text-muted-foreground'
                  }`}>
                    {index + 1}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mobile/Tablet Timeline */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute top-0 bottom-0 right-8 w-0.5 bg-muted">
              <div 
                className="absolute top-0 right-0 w-full bg-gradient-to-b from-gold to-gold-dark transition-all duration-[3000ms] ease-out"
                style={{ height: activeStep >= 0 ? `${((activeStep + 1) / steps.length) * 100}%` : '0%' }}
              />
            </div>

            {/* Steps */}
            <div className="space-y-6">
              {steps.map((step, index) => {
                const Icon = step.icon
                const isActive = index <= activeStep

                return (
                  <div
                    key={step.title}
                    className={`relative flex items-center gap-6 transition-all duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-30'
                    }`}
                  >
                    {/* Node */}
                    <div className={`relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500 ${
                      isActive ? 'bg-gold text-primary-foreground shadow-lg shadow-gold/30' : 'bg-muted text-muted-foreground'
                    }`}>
                      <Icon className="w-7 h-7" />
                      {isActive && (
                        <div className="absolute inset-0 rounded-2xl bg-gold/30 blur-xl animate-pulse" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="glass rounded-xl p-4 flex-1">
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          isActive ? 'bg-gold/20 text-gold' : 'bg-muted text-muted-foreground'
                        }`}>
                          {index + 1}
                        </span>
                        <div>
                          <p className={`font-bold transition-colors duration-500 ${
                            isActive ? 'text-gold' : 'text-muted-foreground'
                          }`}>
                            {step.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {step.subtitle}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
