"use client"

import { useEffect, useRef, useState } from "react"
import { 
  MousePointerClick, 
  DollarSign, 
  Target, 
  TrendingUp, 
  Users,
  BarChart3
} from "lucide-react"

const metrics = [
  {
    icon: MousePointerClick,
    label: "CTR",
    value: "3.2%",
    change: "+0.8%",
    trend: "up",
    description: "معدل النقر"
  },
  {
    icon: DollarSign,
    label: "CPC",
    value: "0.45$",
    change: "-15%",
    trend: "up",
    description: "تكلفة النقرة"
  },
  {
    icon: Target,
    label: "CPA",
    value: "12$",
    change: "-35%",
    trend: "up",
    description: "تكلفة الاكتساب"
  },
  {
    icon: TrendingUp,
    label: "ROAS",
    value: "4.2X",
    change: "+1.5X",
    trend: "up",
    description: "عائد الإنفاق الإعلاني"
  },
  {
    icon: Users,
    label: "CR",
    value: "8.5%",
    change: "+2.3%",
    trend: "up",
    description: "معدل التحويل"
  },
  {
    icon: BarChart3,
    label: "LTV",
    value: "450$",
    change: "+85$",
    trend: "up",
    description: "قيمة العميل الدائمة"
  }
]

// Simulated chart data
const chartData = [
  { month: "يناير", value: 65 },
  { month: "فبراير", value: 72 },
  { month: "مارس", value: 68 },
  { month: "أبريل", value: 85 },
  { month: "مايو", value: 92 },
  { month: "يونيو", value: 98 }
]

function MiniChart() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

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

  const maxValue = Math.max(...chartData.map(d => d.value))

  return (
    <div ref={ref} className="glass rounded-2xl p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h4 className="text-lg font-bold text-foreground">نمو الأداء</h4>
          <p className="text-sm text-muted-foreground">آخر 6 أشهر</p>
        </div>
        <div className="text-left">
          <p className="text-2xl font-bold text-gradient-gold">+52%</p>
          <p className="text-xs text-green-500">تحسن إجمالي</p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="flex items-end justify-between gap-2 h-40">
        {chartData.map((data, index) => (
          <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full relative">
              <div 
                className={`w-full bg-gradient-to-t from-gold to-gold-light rounded-t-lg transition-all duration-1000 ease-out ${
                  isVisible ? '' : 'h-0'
                }`}
                style={{ 
                  height: isVisible ? `${(data.value / maxValue) * 100}%` : '0%',
                  minHeight: isVisible ? `${(data.value / maxValue) * 140}px` : '0px',
                  transitionDelay: `${index * 100}ms`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20 rounded-t-lg" />
              </div>
            </div>
            <span className="text-xs text-muted-foreground">{data.month}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function CircularProgress({ value, label }: { value: number; label: string }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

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

  const circumference = 2 * Math.PI * 40
  const strokeDashoffset = circumference - (value / 100) * circumference

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="48"
            cy="48"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-muted"
          />
          <circle
            cx="48"
            cy="48"
            r="40"
            stroke="url(#goldGradient)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={isVisible ? strokeDashoffset : circumference}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#F4E4BC" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold text-gradient-gold">{value}%</span>
        </div>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{label}</p>
    </div>
  )
}

export function KPIDashboardSection() {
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
            لوحة التحكم
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">مقاييس </span>
            <span className="text-gradient-gold">الأداء الحقيقي</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            نتائج محققة لعملائنا - شفافية كاملة في قياس الأداء
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Metrics Cards */}
          <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-4">
            {metrics.map((metric, index) => {
              const Icon = metric.icon
              return (
                <div
                  key={metric.label}
                  className={`glass rounded-2xl p-5 premium-card transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-gold" />
                    </div>
                    <span className="text-xs text-muted-foreground">{metric.description}</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-2xl md:text-3xl font-bold text-foreground">{metric.value}</p>
                      <p className="text-xs font-medium text-green-500">{metric.change}</p>
                    </div>
                    <span className="text-lg font-bold text-gold">{metric.label}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Chart */}
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '600ms' }}>
            <MiniChart />
          </div>
        </div>

        {/* Bottom row with circular progress */}
        <div className={`glass rounded-2xl p-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '800ms' }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-right">
              <h4 className="text-xl font-bold text-foreground mb-2">أهداف الحملة المحققة</h4>
              <p className="text-muted-foreground text-sm">متوسط الأداء عبر جميع الحملات</p>
            </div>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              <CircularProgress value={92} label="الوصول" />
              <CircularProgress value={87} label="التفاعل" />
              <CircularProgress value={78} label="التحويل" />
              <CircularProgress value={95} label="رضا العملاء" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
