"use client"

import { useEffect, useRef, useState } from "react"
import { 
  BarChart3, 
  Users, 
  FileText, 
  Megaphone, 
  MousePointerClick, 
  Target, 
  RefreshCw, 
  Heart, 
  Brain, 
  Search, 
  Globe, 
  TrendingUp 
} from "lucide-react"

const services = [
  {
    icon: BarChart3,
    title: "تحليل السوق",
    description: "فهم عميق للسوق والمنافسين لبناء استراتيجية فعّالة"
  },
  {
    icon: Users,
    title: "تحليل العميل",
    description: "دراسة سلوك العملاء واحتياجاتهم لاستهداف دقيق"
  },
  {
    icon: FileText,
    title: "تجهيز صفحة البيع",
    description: "صفحات هبوط محسّنة للتحويل وتجربة مستخدم استثنائية"
  },
  {
    icon: Megaphone,
    title: "حملات الوعي",
    description: "بناء الوعي بعلامتك التجارية والوصول لجمهور جديد"
  },
  {
    icon: MousePointerClick,
    title: "حملات الزيارات",
    description: "جذب زيارات مؤهلة لموقعك من الجمهور المستهدف"
  },
  {
    icon: Target,
    title: "حملات التحويل",
    description: "تحويل الزوار إلى عملاء وتحقيق المبيعات"
  },
  {
    icon: RefreshCw,
    title: "إعادة الاستهداف",
    description: "إعادة جذب الزوار السابقين وتحويلهم لعملاء"
  },
  {
    icon: Heart,
    title: "زيادة الولاء",
    description: "بناء علاقات طويلة المدى مع عملائك الحاليين"
  },
  {
    icon: Brain,
    title: "AI Marketing",
    description: "تسويق ذكي مدعوم بالذكاء الاصطناعي للنتائج المثلى"
  },
  {
    icon: Search,
    title: "SEO",
    description: "تحسين محركات البحث للظهور في الصفحة الأولى"
  },
  {
    icon: Globe,
    title: "GEO",
    description: "تحسين الظهور المحلي والجغرافي لنشاطك التجاري"
  },
  {
    icon: TrendingUp,
    title: "Scaling",
    description: "توسيع حملاتك الناجحة للوصول لنمو مستدام"
  }
]

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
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

  const Icon = service.icon

  return (
    <div
      ref={ref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative group glass rounded-2xl p-6 premium-card cursor-pointer transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Hover glow effect */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      {/* Icon */}
      <div className={`relative w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-500 ${
        isHovered ? 'bg-gold text-primary-foreground' : 'bg-gold/10 text-gold'
      }`}>
        <Icon className="w-7 h-7" />
        {/* Icon glow */}
        <div className={`absolute inset-0 rounded-xl bg-gold/30 blur-xl transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`} />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-gold transition-colors duration-300">
        {service.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {service.description}
      </p>

      {/* Bottom border glow on hover */}
      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent transition-all duration-500 ${
        isHovered ? 'w-full' : 'w-0'
      }`} />
    </div>
  )
}

export function ServicesSection() {
  const [titleVisible, setTitleVisible] = useState(false)
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTitleVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (titleRef.current) {
      observer.observe(titleRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 checker-pattern opacity-10" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div 
          ref={titleRef}
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass-gold text-gold text-sm font-medium mb-6">
            خدماتنا المتكاملة
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">حلول شاملة </span>
            <span className="text-gradient-gold">لنمو أعمالك</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            نقدم مجموعة متكاملة من الخدمات التسويقية الاحترافية لتحقيق أهدافك
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
