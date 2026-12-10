import type { Metadata } from 'next'
import { IBM_Plex_Mono, Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Kasirin — Aplikasi Kasir & Stok Pintar (EOQ & ROP) untuk UMKM',
  description:
    'Web SaaS Kasir (POS), Cetak Struk Thermal & WhatsApp, Manajemen Stok EOQ & ROP, serta Audit Log untuk toko kelontong dan UMKM Indonesia.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${jakarta.variable} ${plexMono.variable}`}>
      <body className="bg-[#F8FAFC] font-sans text-[#0F172A] antialiased selection:bg-[#2563EB]/15 selection:text-[#1D4ED8]">
        {children}
      </body>
    </html>
  )
}
