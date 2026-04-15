import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { FrameworkSection } from "@/components/framework-section"
import { KPIDashboardSection } from "@/components/kpi-dashboard-section"
import { CaseStudiesSection } from "@/components/case-studies-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      
      {/* Hero */}
      <HeroSection />
      
      {/* Services */}
      <section id="services">
        <ServicesSection />
      </section>
      
      {/* Framework */}
      <section id="framework">
        <FrameworkSection />
      </section>
      
      {/* KPI Dashboard / Results */}
      <section id="results">
        <KPIDashboardSection />
      </section>
      
      {/* Case Studies */}
      <section id="case-studies">
        <CaseStudiesSection />
      </section>
      
      {/* Testimonials */}
      <section id="testimonials">
        <TestimonialsSection />
      </section>
      
      {/* Final CTA */}
      <CTASection />
      
      {/* Footer */}
      <Footer />
    </main>
  )
}
