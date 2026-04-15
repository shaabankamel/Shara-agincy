import type { Metadata } from 'next'
import { Tajawal } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const tajawal = Tajawal({ 
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
  variable: "--font-tajawal"
})

export const metadata: Metadata = {
  title: 'شارة | وكالة تسويق رقمي فاخرة',
  description: 'نحوّل الإعلانات إلى نمو حقيقي ومبيعات قابلة للتوسع - استراتيجيات احترافية لإدارة الحملات الإعلانية، تحسين التحويل، ورفع العائد على الإنفاق الإعلاني',
  generator: 'v0.app',
  icons: {
    icon: '/images/shara-logo.png',
    apple: '/images/shara-logo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className="bg-background">
      <body className={`${tajawal.className} antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
