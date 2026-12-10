'use client'

import { BrandMark } from '@/components/BrandMark'

const WEB_KASIR_URL = process.env.NEXT_PUBLIC_WEB_KASIR_URL || 'http://localhost:5173'

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex items-center gap-2.5">
          <BrandMark className="h-8 w-8" />
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              Kasirin
            </span>
            <span className="hidden text-xs font-medium text-slate-500 sm:inline">POS UMKM</span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <a href="#fitur" className="transition-colors hover:text-blue-600">
            Cara Kerja
          </a>
          <a href="#eoq-rop" className="transition-colors hover:text-blue-600">
            Simulator EOQ &amp; ROP
          </a>
          <a href="#harga" className="transition-colors hover:text-blue-600">
            Paket &amp; Add-On
          </a>
          <a href="#faq" className="transition-colors hover:text-blue-600">
            Tanya Jawab
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={`${WEB_KASIR_URL}/login`}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Masuk
          </a>
          <a
            href={`${WEB_KASIR_URL}/register`}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Coba Gratis
          </a>
        </div>
      </div>
    </header>
  )
}
