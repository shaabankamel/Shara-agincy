"use client"

import { useEffect, useRef, useState } from "react"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "أحمد الحربي",
    role: "المدير التنفيذي",
    company: "متجر أناقة",
    content: "تعاملنا مع عدة وكالات سابقاً، لكن شارة كانت مختلفة تماماً. النتائج فاقت توقعاتنا والتواصل كان احترافياً طوال الوقت. ضاعفنا مبيعاتنا في 4 أشهر فقط.",
    rating: 5,
    avatar: "أ"
  },
  {
    id: 2,
    name: "سارة القحطاني",
    role: "مديرة التسويق",
    company: "منصة تعلّم",
    content: "فريق شارة يفهم السوق السعودي بعمق. استراتيجيتهم في الحملات الإعلانية حققت لنا عائد استثمار 5 أضعاف. أنصح بهم بشدة.",
    rating: 5,
    avatar: "س"
  },
  {
    id: 3,
    name: "خالد المطيري",
    role: "مؤسس",
    company: "تطبيق توصيل",
    content: "من أفضل القرارات التي اتخذناها. شارة ساعدتنا في خفض تكلفة اكتساب العميل بنسبة 60% مع زيادة جودة العملاء المحتملين.",
    rating: 5,
    avatar: "خ"
  },
  {
    id: 4,
    name: "نورة العتيبي",
    role: "صاحبة مشروع",
    company: "براند أزياء",
    content: "احترافية عالية ونتائج مبهرة. فريق شارة كان معنا خطوة بخطوة في بناء علامتنا التجارية من الصفر حتى أصبحنا من أشهر البراندات المحلية.",
    rating: 5,
    avatar: "ن"
  },
  {
    id: 5,
    name: "فيصل الدوسري",
    role: "مدير العمليات",
    company: "شركة عقارية",
    content: "نتائج مذهلة في قطاع العقارات الصعب. شارة فهمت طبيعة عملائنا وقدمت حملات موجهة حققت لنا عشرات العملاء المؤهلين شهرياً.",
    rating: 5,
    avatar: "ف"
  },
  {
    id: 6,
    name: "ريم السبيعي",
    role: "مديرة المبيعات",
    company: "أكاديمية تدريب",
    content: "التعامل مع شارة غيّر نظرتنا للتسويق الرقمي. فريق محترف يعرف كيف يحول الميزانية إلى نتائج ملموسة. شراكة ناجحة ومستمرة.",
    rating: 5,
    avatar: "ر"
  }
]

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 100)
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
      className={`relative glass rounded-2xl p-6 premium-card transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Quote icon */}
      <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gold flex items-center justify-center shadow-lg shadow-gold/30">
        <Quote className="w-5 h-5 text-primary-foreground" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-gold text-gold" />
        ))}
      </div>

      {/* Content */}
      <p className="text-foreground leading-relaxed mb-6">
        &quot;{testimonial.content}&quot;
      </p>

      {/* Author */}
      <div className="flex items-center gap-4 pt-4 border-t border-border">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-primary-foreground font-bold text-lg">
          {testimonial.avatar}
        </div>
        <div>
          <p className="font-bold text-foreground">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">{testimonial.role} • {testimonial.company}</p>
        </div>
      </div>
    </div>
  )
}

export function TestimonialsSection() {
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
      <div className="absolute inset-0 checker-pattern opacity-5" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-block px-4 py-1.5 rounded-full glass-gold text-gold text-sm font-medium mb-6">
            آراء العملاء
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">ماذا يقول </span>
            <span className="text-gradient-gold">عملاؤنا</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            ثقة عملائنا هي أكبر شهادة على جودة عملنا
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Trust indicators */}
        <div className={`flex flex-wrap items-center justify-center gap-8 mt-16 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="text-center">
            <p className="text-3xl font-bold text-gradient-gold">+150</p>
            <p className="text-sm text-muted-foreground">عميل سعيد</p>
          </div>
          <div className="w-px h-12 bg-border hidden sm:block" />
          <div className="text-center">
            <p className="text-3xl font-bold text-gradient-gold">4.9/5</p>
            <p className="text-sm text-muted-foreground">تقييم العملاء</p>
          </div>
          <div className="w-px h-12 bg-border hidden sm:block" />
          <div className="text-center">
            <p className="text-3xl font-bold text-gradient-gold">98%</p>
            <p className="text-sm text-muted-foreground">معدل الرضا</p>
          </div>
          <div className="w-px h-12 bg-border hidden sm:block" />
          <div className="text-center">
            <p className="text-3xl font-bold text-gradient-gold">+500</p>
            <p className="text-sm text-muted-foreground">حملة ناجحة</p>
          </div>
        </div>
      </div>
    </section>
  )
}
