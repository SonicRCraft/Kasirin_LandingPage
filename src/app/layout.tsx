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

const SITE_URL = 'https://kioshub.my.id'
const SITE_TITLE = 'KiosHub — Aplikasi Kasir POS, Shift Laci, Buku Kasbon & Stok Pintar UMKM'
const SITE_DESC =
  'Web SaaS Kasir POS online & offline PWA untuk warung sembako, toko kelontong, dan UMKM Indonesia. Dilengkapi Tutup Shift Blind Close, Buku Kasbon + Tagih WhatsApp 1-klik, struk thermal 58/80mm, subdomain toko sendiri, dan engine stok EOQ & ROP.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | KiosHub',
  },
  description: SITE_DESC,
  keywords: [
    'aplikasi kasir UMKM',
    'aplikasi kasir warung sembako',
    'POS toko kelontong',
    'kasir online offline PWA',
    'buku kasbon digital',
    'tutup shift kasir blind close',
    'cetak struk thermal WhatsApp',
    'manajemen stok EOQ ROP',
    'KiosHub',
  ],
  authors: [{ name: 'KiosHub Indonesia', url: SITE_URL }],
  creator: 'KiosHub Indonesia',
  publisher: 'KiosHub Indonesia',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: SITE_URL,
    siteName: 'KiosHub',
    title: SITE_TITLE,
    description: SITE_DESC,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESC,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'KiosHub',
      url: SITE_URL,
      description: SITE_DESC,
    },
    {
      '@type': 'SoftwareApplication',
      name: 'KiosHub WebKasir',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Windows, macOS, Android, iOS',
      url: SITE_URL,
      description: SITE_DESC,
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'IDR',
        lowPrice: '0',
        highPrice: '149000',
        offerCount: '3',
      },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${jakarta.variable} ${plexMono.variable}`}>
      <body className="bg-[#F8FAFC] font-sans text-[#0F172A] antialiased selection:bg-[#2563EB]/15 selection:text-[#1D4ED8]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
