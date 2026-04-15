"use client"

import Image from "next/image"
import { Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

const footerLinks = {
  services: [
    { label: "تحليل السوق", href: "#" },
    { label: "إدارة الحملات", href: "#" },
    { label: "تحسين التحويل", href: "#" },
    { label: "AI Marketing", href: "#" },
    { label: "SEO & GEO", href: "#" }
  ],
  company: [
    { label: "من نحن", href: "#" },
    { label: "فريق العمل", href: "#" },
    { label: "الشراكات", href: "#" },
    { label: "التوظيف", href: "#" }
  ],
  resources: [
    { label: "المدونة", href: "#" },
    { label: "دراسات الحالة", href: "#" },
    { label: "الأدوات المجانية", href: "#" },
    { label: "الأسئلة الشائعة", href: "#" }
  ]
}

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" }
]

export function Footer() {
  return (
    <footer className="relative bg-charcoal border-t border-border">
      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="relative w-32 h-12 mb-6">
              <Image
                src="/images/shara-logo.png"
                alt="شارة"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed max-w-sm">
              وكالة تسويق رقمي فاخرة متخصصة في تحويل الإعلانات إلى نمو حقيقي ومبيعات قابلة للتوسع.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a href="mailto:info@shara.sa" className="flex items-center gap-3 text-muted-foreground hover:text-gold transition-colors">
                <Mail className="w-4 h-4" />
                <span>info@shara.sa</span>
              </a>
              <a href="https://wa.me/966115033628" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-gold transition-colors">
                <Phone className="w-4 h-4" />
                <span dir="ltr">+966 11 503 3628</span>
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>الرياض، المملكة العربية السعودية</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-gold hover:bg-gold/10 transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-foreground font-bold mb-6">الخدمات</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground hover:text-gold transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-foreground font-bold mb-6">الشركة</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground hover:text-gold transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-foreground font-bold mb-6">الموارد</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground hover:text-gold transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} شارة. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-gold transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-gold transition-colors">الشروط والأحكام</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
