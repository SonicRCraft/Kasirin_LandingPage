import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  FileText,
  Globe,
  Lock,
  MessageCircle,
  Printer,
  ShieldCheck,
  ShoppingCart,
  Users,
  Wallet,
  WifiOff,
} from 'lucide-react'
import { BrandMark } from '@/components/BrandMark'
import { Navbar } from '@/components/Navbar'
import { EoqPreviewSection } from '@/components/EoqPreviewSection'
import { PricingCalculator } from '@/components/PricingCalculator'
import { FaqSection } from '@/components/FaqSection'

const WEB_KASIR_URL = process.env.NEXT_PUBLIC_WEB_KASIR_URL || 'http://localhost:5173'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-blue-50/60 via-white to-white py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-72 max-w-4xl rounded-full bg-blue-100/50 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy & CTA */}
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/90 px-3 py-1 text-xs font-semibold text-blue-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Hub Digital Warung Sembako &amp; Kios Modern Indonesia
              </div>

              <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
                Satu hub untuk kasir cepat, stok rapi, dan kios modern.
              </h1>

              <p className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
                Punya alamat toko sendiri (
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-blue-700">
                  namakios.kioshub.my.id
                </code>
                ), kasir cepat mode offline PWA,{' '}
                <strong className="font-semibold text-slate-900">Tutup Shift laci (Blind Close)</strong>,{' '}
                <strong className="font-semibold text-slate-900">Buku Kasbon + tagih WhatsApp</strong>, cetak struk thermal 58/80mm, hingga kulakan otomatis berbasis{' '}
                <strong className="font-semibold text-slate-900">EOQ &amp; ROP</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="/#harga"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-all hover:bg-blue-700"
                >
                  Daftar Gratis 14 Hari <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#harga"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                >
                  Bandingkan Paket
                </a>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-slate-200/80 pt-5 text-xs font-medium text-slate-600 sm:flex sm:flex-wrap sm:items-center sm:gap-x-5">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-blue-600" />
                  Subdomain Kios Sendiri
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wallet className="h-3.5 w-3.5 text-blue-600" />
                  Shift Blind Close
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-blue-600" />
                  Buku Kasbon &amp; Tagih WA
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Printer className="h-3.5 w-3.5 text-blue-600" />
                  Thermal 58/80mm &amp; WA PDF
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <WifiOff className="h-3.5 w-3.5 text-blue-600" />
                  Mode Offline PWA
                </span>
              </div>
            </div>

            {/* Right: Browser Window Mockup (Non-Overlapping Cart + Receipt) */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/5">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/80 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 shadow-2xs">
                    <Lock className="h-3 w-3 text-emerald-600" />
                    <span className="font-mono">sumberrejeki.kioshub.my.id/pos</span>
                  </div>
                  <span className="hidden rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 sm:inline-flex">
                    Online · PWA
                  </span>
                </div>

                {/* Inner Two-Column POS + Thermal Receipt Preview */}
                <div className="grid grid-cols-1 gap-4 bg-slate-50/70 p-4 sm:grid-cols-12 sm:items-start">
                  {/* POS Register Cart */}
                  <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs sm:col-span-7">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                      <div>
                        <p className="text-xs font-bold text-slate-900">TOKO SUMBER REJEKI</p>
                        <p className="text-[11px] text-slate-500">Shift Pagi · Kasir: Sari</p>
                      </div>
                      <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                        Kasir Aktif
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-1.5 text-[11px] text-slate-400">
                      <span>Scan barcode / ketik barang...</span>
                      <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
                        F2
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      {[
                        { name: 'Beras Ramos 5kg', qty: '1 sak', price: 'Rp 72.000' },
                        { name: 'Minyak Goreng 2L', qty: '2 pouch', price: 'Rp 70.000' },
                        { name: 'Teh Celup Box 25s', qty: '3 dus', price: 'Rp 21.000' },
                      ].map((row) => (
                        <div
                          key={row.name}
                          className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/50 px-2.5 py-2"
                        >
                          <div>
                            <p className="font-semibold text-slate-900">{row.name}</p>
                            <p className="text-[11px] text-slate-500">{row.qty}</p>
                          </div>
                          <span className="font-semibold text-slate-900 tabular-nums">
                            {row.price}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2 text-xs text-white">
                      <span className="font-medium text-slate-300">Total (QRIS / Tunai / Kasbon)</span>
                      <span className="font-bold tabular-nums">Rp 163.000</span>
                    </div>
                  </div>

                  {/* Thermal Paper Receipt (Side-by-side, zero overlap) */}
                  <div className="receipt-tear rounded-t-xl border border-b-0 border-slate-200 bg-white p-3.5 font-mono text-[10.5px] text-slate-900 shadow-sm sm:col-span-5">
                    <div className="text-center">
                      <p className="font-bold uppercase tracking-wide">TOKO SUMBER REJEKI</p>
                      <p className="text-[9.5px] text-slate-500">Jl. Pasar Baru No. 14</p>
                    </div>
                    <div className="my-2 border-t border-dashed border-slate-300" />
                    <div className="flex justify-between text-[9.5px] text-slate-500">
                      <span>INV-0048</span>
                      <span>14:22 WIB</span>
                    </div>
                    <div className="my-2 border-t border-dashed border-slate-300" />
                    <div className="space-y-1">
                      <div className="flex justify-between gap-2">
                        <span className="truncate">Beras 5kg x1</span>
                        <span className="tabular-nums">72.000</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="truncate">Minyak 2L x2</span>
                        <span className="tabular-nums">70.000</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="truncate">Teh Celup x3</span>
                        <span className="tabular-nums">21.000</span>
                      </div>
                    </div>
                    <div className="my-2 border-t border-dashed border-slate-300" />
                    <div className="flex justify-between text-[11px] font-bold">
                      <span>TOTAL</span>
                      <span className="tabular-nums">Rp 163.000</span>
                    </div>
                    <p className="mt-2 text-center text-[9.5px] text-slate-500">
                      Terima kasih sudah berbelanja
                    </p>
                  </div>
                </div>

                {/* Bottom Status Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-2 text-[11px] text-slate-500">
                  <span>Shift Laci + Buku Kasbon + EOQ/ROP Aktif</span>
                  <span className="font-medium text-emerald-700">Sinkronisasi cloud real-time</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Bento Features */}
      <section id="fitur" className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Alur Kerja Harian Toko
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Dibuat mengikuti ritme kerja di meja kasir dan gudang.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
            {/* 01 */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:border-blue-200 hover:shadow-md lg:col-span-7">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <ShoppingCart className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-blue-600">
                    01 · Kasir POS &amp; Offline PWA
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  Checkout cepat dengan Tunai, QRIS, Transfer, Kasbon &amp; mode offline
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Kasir tidak perlu mengetik panjang saat pembeli antre. Scan barcode langsung masuk
                  keranjang, pilih Tunai, QRIS, Transfer, atau Kasbon (termasuk DP), dan transaksi
                  tetap jalan saat Wi-Fi warung putus lalu sinkron otomatis saat online.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-xs font-medium">
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700">
                  F2 · Scan / Cari
                </span>
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700">
                  F4 · Bayar
                </span>
                <span className="rounded-md bg-blue-50 px-2.5 py-1 text-blue-700">
                  Uang Pas / 50rb / 100rb / Kasbon
                </span>
              </div>
            </div>

            {/* 02 */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:border-blue-200 hover:shadow-md lg:col-span-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <FileText className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-blue-600">
                    02 · Create Struk &amp; MinIO
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  Struk kertas 58/80mm &amp; PDF siap kirim WhatsApp
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Kertas struk habis? Arsip PDF transaksi otomatis tersimpan aman di MinIO S3 dan bisa
                  langsung dikirim ke WhatsApp pelanggan.
                </p>
              </div>
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] text-slate-700">
                <p className="font-semibold text-slate-900">Struk Belanja *Toko Sumber Rejeki*</p>
                <p className="text-slate-500">No: INV-20261204-0048 · Total: Rp 163.000</p>
                <p className="mt-1 truncate text-blue-600">
                  Unduh Struk PDF: https://api.kioshub.my.id/receipt/INV-0048.pdf
                </p>
              </div>
            </div>

            {/* 03: Tutup Shift Blind Close */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:border-blue-200 hover:shadow-md lg:col-span-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <Wallet className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-emerald-700">
                    03 · Tutup Shift &amp; Laci (Blind Close)
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  Cegah uang laci selisih dengan rekonsiliasi shift jujur
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Kasir mencatat modal awal saat buka shift, lalu menghitung uang fisik laci saat
                  tutup shift <strong>tanpa melihat angka sistem terlebih dahulu (Blind Close)</strong>.
                  Sistem otomatis membandingkan dengan penjualan tunai + cicilan kasbon dan mencatat
                  selisihnya ke Audit Log Owner.
                </p>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                <div>
                  <p className="text-[10px] text-slate-500">Ekspektasi Laci</p>
                  <p className="font-bold text-slate-900 tabular-nums">Rp 850.000</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">Fisik Dihitung</p>
                  <p className="font-bold text-slate-900 tabular-nums">Rp 850.000</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">Selisih Shift</p>
                  <p className="font-bold text-emerald-700">Pas (Rp 0)</p>
                </div>
              </div>
            </div>

            {/* 04: Buku Kasbon & Tagih WA */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:border-blue-200 hover:shadow-md lg:col-span-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-amber-700">
                    04 · Buku Kasbon &amp; Tagih WhatsApp 1-Klik
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  Catat piutang pelanggan &amp; kirim pengingat WA tanpa canggung
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Pelanggan langganan bayar belakangan atau pakai DP? Catat langsung dari kasir POS
                  atau secara manual. Pantau total piutang, terima cicilan Tunai/QRIS/Transfer, dan
                  kirim rincian tagihan sopan ke WhatsApp pelanggan hanya dengan 1 klik.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs">
                <div>
                  <p className="font-bold text-slate-900">Bu Siti · Sisa Kasbon Rp 45.000</p>
                  <p className="text-[11px] text-slate-600">Nota INV-0052 · Jatuh Tempo 30 Des</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white">
                  <MessageCircle className="h-3.5 w-3.5" />
                  Tagih WA
                </span>
              </div>
            </div>

            {/* 05 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:border-blue-200 hover:shadow-md lg:col-span-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Globe className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold text-blue-600">05 · Subdomain Kios</span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                Alamat toko unik siap pakai instan
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Setiap toko memilih subdomain sendiri saat daftar, dengan data kasir &amp; cache
                offline terisolasi per alamat.
              </p>
              <div className="mt-4 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-2 font-mono text-[11px] font-semibold text-blue-700">
                tokoanda.kioshub.my.id
              </div>
            </div>

            {/* 06 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:border-blue-200 hover:shadow-md lg:col-span-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Users className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold text-blue-600">06 · Hak Akses Peran</span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                Pisahkan Owner, Kasir &amp; Gudang
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Admin Gudang khusus Premium. Kasir fokus melayani pembeli tanpa akses HPP atau void
                nota.
              </p>
              <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
                <div className="flex justify-between">
                  <span className="font-medium text-slate-900">Owner</span>
                  <span className="font-medium text-blue-600">Penuh + Audit</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-slate-900">Kasir</span>
                  <span className="text-slate-500">POS, Shift &amp; Kasbon</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-slate-900">Admin Gudang</span>
                  <span className="font-medium text-amber-600">Premium · EOQ</span>
                </div>
              </div>
            </div>

            {/* 07 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:border-blue-200 hover:shadow-md lg:col-span-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold text-blue-600">07 · Audit Log</span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                Semua aktivitas staf tercatat rapi
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Owner memantau transaksi, void nota, selisih tutup shift, cicilan kasbon, hingga
                opname stok &amp; PO secara transparan.
              </p>
              <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-700">
                <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>Eksklusif hanya untuk Owner</span>
              </div>
            </div>

            {/* 08 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:border-blue-200 hover:shadow-md lg:col-span-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <BarChart3 className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold text-blue-600">08 · Laporan Pemilik</span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                Omzet, laba &amp; peringatan kulakan
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Pantau pemasukan Tunai vs QRIS hari ini, nilai aset gudang, dan barang yang menyentuh
                titik ROP.
              </p>
              <div className="mt-4 flex justify-between border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                <span>Tren 7 Hari</span>
                <span>Laba HPP</span>
                <span>Alert ROP</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EoqPreviewSection />
      <PricingCalculator />
      <FaqSection />

      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <BrandMark className="h-8 w-8" />
            <div>
              <p className="font-display font-bold text-slate-900">
                Kios<span className="text-blue-600">Hub</span>
              </p>
              <p className="text-xs text-slate-500">
                Hub Kasir, Shift Laci, Buku Kasbon &amp; Stok Pintar UMKM berbasis Cloud · &copy; 2026
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <a href="#fitur" className="transition-colors hover:text-blue-600">
              Cara Kerja
            </a>
            <a href="#eoq-rop" className="transition-colors hover:text-blue-600">
              EOQ &amp; ROP
            </a>
            <a href="#harga" className="transition-colors hover:text-blue-600">
              Paket &amp; Harga
            </a>
            <a
              href={`${WEB_KASIR_URL}/login`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:text-blue-700"
            >
              Masuk KiosHub &rarr;
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
