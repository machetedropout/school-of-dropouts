import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'School of Dropouts | Start Yesterday. Stay Different.',
  description: 'Helping entrepreneurs in Botswana—especially dropouts, rebels, and DIY founders—start and grow companies. Bold. Rebellious. Results-driven.',
  keywords: 'startup, entrepreneur, Botswana, business compliance, digital marketing, tender support, manufacturing',
  authors: [{ name: 'School of Dropouts' }],
  openGraph: {
    title: 'School of Dropouts | Start Yesterday. Stay Different.',
    description: 'Helping entrepreneurs in Botswana start and grow companies.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}