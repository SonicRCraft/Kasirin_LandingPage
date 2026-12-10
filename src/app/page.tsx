import { ArrowRight, Check } from 'lucide-react'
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
      <section className="border-b border-slate-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Untuk Warung Sembako &amp; Toko Kelontong Indonesia
              </p>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
                Kasir cepat untuk warung harian, stok rapi tanpa kira-kira.
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
                Catat penjualan dalam hitungan detik, cetak struk thermal 58/80mm atau kirim PDF ke
                WhatsApp pembeli, dan pantau aktivitas kasir hingga kulakan otomatis dengan{' '}
                <strong className="text-slate-900">EOQ &amp; ROP</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`${WEB_KASIR_URL}/register`}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Daftar Gratis 14 Hari <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#harga"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                >
                  Bandingkan Paket
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 pt-5 text-xs font-medium text-slate-500">
                <span>Printer 58mm / 80mm</span>
                <span>·</span>
                <span>Struk PDF MinIO + WhatsApp</span>
                <span>·</span>
                <span>Audit Log Owner</span>
              </div>
            </div>

            {/* POS Register + Thermal Paper Receipt */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div>
                      <p className="text-xs font-bold text-slate-900">TOKO SUMBER REJEKI</p>
                      <p className="text-[11px] text-slate-500">Shift Pagi · Kasir: Sari</p>
                    </div>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200">
                      Online
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-400">
                    <span>Scan barcode / ketik nama barang...</span>
                    <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
                      F2
                    </span>
                  </div>

                  <div className="mt-3 space-y-2 text-xs">
                    {[
                      { name: 'Beras Ramos 5kg', qty: '1 sak', price: 'Rp 72.000' },
                      { name: 'Minyak Goreng 2L', qty: '2 pouch', price: 'Rp 70.000' },
                      { name: 'Teh Celup Box 25s', qty: '3 dus', price: 'Rp 21.000' },
                    ].map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2"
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
                </div>

                {/* Thermal Receipt (mono is authentic here!) */}
                <div className="receipt-tear mt-4 ml-auto w-full max-w-[290px] rounded-t-lg border border-b-0 border-slate-200 bg-white p-4 font-mono text-[11px] text-slate-900 shadow-md sm:-mt-12 sm:mr-3">
                  <div className="text-center">
                    <p className="font-bold uppercase tracking-wide">TOKO SUMBER REJEKI</p>
                    <p className="text-[10px] text-slate-500">Jl. Pasar Baru No. 14</p>
                  </div>
                  <div className="my-2 border-t border-dashed border-slate-300" />
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>INV-20261204-0048</span>
                    <span>14:22 WIB</span>
                  </div>
                  <div className="my-2 border-t border-dashed border-slate-300" />
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>Beras Ramos 5kg x1</span>
                      <span className="tabular-nums">72.000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Minyak Goreng 2L x2</span>
                      <span className="tabular-nums">70.000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Teh Celup 25s x3</span>
                      <span className="tabular-nums">21.000</span>
                    </div>
                  </div>
                  <div className="my-2 border-t border-dashed border-slate-300" />
                  <div className="flex justify-between text-xs font-bold">
                    <span>TOTAL (QRIS)</span>
                    <span className="tabular-nums">Rp 163.000</span>
                  </div>
                  <p className="mt-2 text-center text-[10px] text-slate-500">
                    Terima kasih sudah berbelanja
                  </p>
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

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 lg:col-span-7">
              <div>
                <span className="text-xs font-semibold text-blue-600">01 · Kasir POS</span>
                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  Checkout cepat dengan tombol pecahan uang pas &amp; scan barcode
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Kasir tidak perlu mengetik panjang saat pembeli antre. Scan barcode langsung
                  masuk keranjang, pilih Tunai, QRIS, atau Transfer, dan kembalian terhitung
                  otomatis.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-xs font-medium">
                <span className="rounded-md bg-slate-50 border border-slate-200 px-2.5 py-1 text-slate-700">
                  F2 · Scan / Cari
                </span>
                <span className="rounded-md bg-slate-50 border border-slate-200 px-2.5 py-1 text-slate-700">
                  F4 · Bayar
                </span>
                <span className="rounded-md bg-blue-50 px-2.5 py-1 text-blue-700">
                  Uang Pas / 50rb / 100rb
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 lg:col-span-5">
              <div>
                <span className="text-xs font-semibold text-blue-600">
                  02 · Create Struk &amp; MinIO
                </span>
                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  Struk kertas 58/80mm &amp; PDF siap kirim WhatsApp
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Kertas struk habis? Arsip PDF transaksi otomatis tersimpan di MinIO dan bisa
                  langsung dikirim ke WhatsApp pelanggan.
                </p>
              </div>
              <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] text-slate-700">
                <p className="font-semibold text-slate-900">Struk Belanja *Toko Sumber Rejeki*</p>
                <p className="text-slate-500">No: INV-20261204-0048 · Total: Rp 163.000</p>
                <p className="mt-1 truncate text-blue-600">
                  Unduh Struk PDF: https://minio.../receipt.pdf
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-7 lg:col-span-4">
              <span className="text-xs font-semibold text-blue-600">03 · Hak Akses Peran</span>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Pisahkan Owner, Kasir &amp; Admin Gudang
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Role Admin Gudang hanya muncul di Paket Premium. Kasir tetap fokus melayani pembeli
                tanpa akses HPP atau void nota.
              </p>
              <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
                <div className="flex justify-between">
                  <span className="font-medium text-slate-900">Owner</span>
                  <span className="font-medium text-blue-600">Akses penuh + Audit Log</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-slate-900">Kasir</span>
                  <span className="text-slate-500">POS &amp; Cetak Struk</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-slate-900">Admin Gudang</span>
                  <span className="font-medium text-amber-600">Premium · EOQ &amp; PO</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-7 lg:col-span-4">
              <span className="text-xs font-semibold text-blue-600">
                04 · Audit Log Aktivitas
              </span>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Semua aktivitas staf tercatat untuk Pemilik Toko
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Owner dapat memantau transaksi, pembatalan nota, penyesuaian stok, hingga PO yang
                dibuat staf secara transparan tanpa bising log login.
              </p>
              <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-700">
                <Check className="h-4 w-4 text-emerald-600" />
                <span>Eksklusif hanya terlihat oleh Owner &amp; SuperAdmin</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-7 lg:col-span-4">
              <span className="text-xs font-semibold text-blue-600">05 · Laporan Pemilik</span>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Ringkasan omzet, laba &amp; peringatan kulakan
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Pantau pemasukan Tunai vs QRIS hari ini, nilai aset stok di gudang, dan daftar
                barang yang sudah menyentuh titik ROP.
              </p>
              <div className="mt-4 flex justify-between border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                <span>Tren 7 Hari</span>
                <span>Laba Kotor HPP</span>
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
              <p className="font-display font-bold text-slate-900">Kasirin</p>
              <p className="text-xs text-slate-500">
                Kasir &amp; Stock Management UMKM berbasis Cloud
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <a href="#fitur" className="hover:text-blue-600">
              Cara Kerja
            </a>
            <a href="#eoq-rop" className="hover:text-blue-600">
              EOQ &amp; ROP
            </a>
            <a href="#harga" className="hover:text-blue-600">
              Paket &amp; Harga
            </a>
            <a href={`${WEB_KASIR_URL}/login`} className="font-semibold text-blue-600">
              Masuk WebKasir &rarr;
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
