"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, TrendingUp, TrendingDown } from "lucide-react"

const caseStudies = [
  {
    id: 1,
    industry: "التجارة الإلكترونية",
    title: "متجر أزياء إلكتروني",
    description: "تحويل متجر إلكتروني ناشئ إلى علامة تجارية رائدة في سوق الأزياء السعودي",
    metrics: {
      roas: { before: "1.2X", after: "4.8X", change: "+300%" },
      cpa: { before: "85$", after: "32$", change: "-62%" },
      revenue: { before: "45K$", after: "280K$", change: "+522%" }
    },
    duration: "6 أشهر"
  },
  {
    id: 2,
    industry: "العقارات",
    title: "شركة تطوير عقاري",
    description: "جذب عملاء مؤهلين لمشاريع سكنية فاخرة بتكلفة اكتساب منخفضة",
    metrics: {
      roas: { before: "0.8X", after: "3.5X", change: "+337%" },
      cpa: { before: "250$", after: "95$", change: "-62%" },
      leads: { before: "45", after: "380", change: "+744%" }
    },
    duration: "4 أشهر"
  },
  {
    id: 3,
    industry: "التعليم",
    title: "منصة تعليمية",
    description: "مضاعفة عدد المشتركين في الدورات التدريبية مع خفض تكلفة الاكتساب",
    metrics: {
      roas: { before: "1.5X", after: "5.2X", change: "+247%" },
      cpa: { before: "45$", after: "18$", change: "-60%" },
      students: { before: "800", after: "4,500", change: "+462%" }
    },
    duration: "5 أشهر"
  }
]

function CaseStudyCard({ study, index }: { study: typeof caseStudies[0]; index: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 200)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [index])

  return (
    <div
      ref={ref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative glass rounded-3xl p-8 premium-card transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      {/* Hover glow */}
      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br from-gold/10 to-transparent transition-opacity duration-500 ${
        isHovered ? 'opacity-100' : 'opacity-0'
      }`} />

      {/* Badge */}
      <div className="relative flex items-center justify-between mb-6">
        <span className="px-3 py-1 rounded-full bg-gold/10 text-gold text-sm font-medium">
          {study.industry}
        </span>
        <span className="text-muted-foreground text-sm">{study.duration}</span>
      </div>

      {/* Title */}
      <h3 className="relative text-2xl font-bold text-foreground mb-3">{study.title}</h3>
      <p className="relative text-muted-foreground mb-8 leading-relaxed">{study.description}</p>

      {/* Metrics Grid */}
      <div className="relative grid grid-cols-3 gap-4 mb-6">
        {Object.entries(study.metrics).map(([key, value]) => (
          <div key={key} className="text-center">
            <div className="flex flex-col items-center gap-2 mb-2">
              <div className="flex items-center gap-1 text-muted-foreground text-sm">
                <span className="line-through">{value.before}</span>
              </div>
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-xl font-bold text-gradient-gold">{value.after}</span>
            </div>
            <div className="flex items-center justify-center gap-1">
              <span className="text-green-500 text-sm font-medium">{value.change}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1 uppercase">{key}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="relative flex items-center justify-between pt-6 border-t border-border">
        <span className="text-sm text-muted-foreground">عرض التفاصيل</span>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
          isHovered ? 'bg-gold text-primary-foreground' : 'bg-gold/10 text-gold'
        }`}>
          <ArrowUpRight className="w-5 h-5" />
        </div>
      </div>
    </div>
  )
}

export function CaseStudiesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal to-background" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-block px-4 py-1.5 rounded-full glass-gold text-gold text-sm font-medium mb-6">
            قصص النجاح
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">نتائج </span>
            <span className="text-gradient-gold">حقيقية</span>
            <span className="text-foreground"> لعملائنا</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            أرقام تتحدث عن نفسها - تعرف على كيف ساعدنا عملاءنا في تحقيق نمو استثنائي
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={study.id} study={study} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-12 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-muted-foreground mb-4">هل تريد أن تكون قصة النجاح التالية؟</p>
          <button className="btn-gold-glow text-primary-foreground px-8 py-3 rounded-xl font-bold">
            تواصل معنا الآن
          </button>
        </div>
      </div>
    </section>
  )
}
