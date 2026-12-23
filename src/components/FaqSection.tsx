'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    q: 'Apakah harus membeli mesin kasir khusus atau printer mahal?',
    a: 'Tidak. WebKasir berjalan langsung di browser laptop, PC Windows/Mac, maupun tablet. Untuk cetak kertas, cukup gunakan printer thermal USB atau Bluetooth 58mm/80mm yang banyak dijual untuk UMKM.',
  },
  {
    q: 'Bagaimana cara kerja Tutup Shift Blind Close dan Buku Kasbon?',
    a: 'Saat buka shift, kasir mencatat modal awal laci. Ketika tutup shift, kasir menghitung uang tunai fisik di laci tanpa melihat angka ekspektasi sistem (Blind Close), lalu sistem otomatis menghitung selisihnya dan melaporkannya ke Owner. Untuk pelanggan yang berhutang, kasir cukup memilih metode Kasbon (bisa dengan DP), lalu melacak cicilan dan mengirim pengingat tagihan via WhatsApp dalam 1 klik.',
  },
  {
    q: 'Bagaimana cara kerja struk digital PDF & WhatsApp?',
    a: 'Saat kasir menyelesaikan pembayaran, sistem otomatis menyusun file PDF struk ukuran 80mm dan menyimpannya di penyimpanan cloud MinIO. Kasir bisa mencetak kertas saat itu juga atau menekan tombol WhatsApp untuk mengirim link struk resmi ke pembeli.',
  },
  {
    q: 'Apakah pemilik warung harus mengerti rumus EOQ & ROP secara manual?',
    a: 'Tidak perlu. Di mode otomatis Paket Premium, Anda cukup mengisi harga beli dari agen, estimasi ongkos kirim/kulakan per order, dan lama pengiriman supplier. Rata-rata penjualan harian dihitung otomatis dari transaksi kasir.',
  },
  {
    q: 'Bagaimana pemilik toko memantau aktivitas kasir & staf gudang?',
    a: 'KiosHub menyediakan fitur Audit Log khusus Pemilik Toko (Owner) yang mencatat seluruh aktivitas penting—mulai dari checkout, pembatalan nota, selisih tutup shift, pembayaran kasbon, perubahan stok, hingga pembuatan PO—tanpa memenuhi log dengan aktivitas login.',
  },
  {
    q: 'Bagaimana jika jumlah kasir di toko saya melebihi 5 atau 15 user?',
    a: 'Anda tidak perlu mengganti paket langganan hanya karena menambah kasir. Dari menu Paket & Add-On di WebKasir (atau langsung saat daftar), Anda bisa membeli Add-On slot user aktif Rp 15.000/user per bulan.',
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Tanya Jawab
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
              Hal yang paling sering ditanyakan pemilik toko.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Ringkas, praktis, dan langsung pada kebutuhan operasional harian di meja kasir.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-semibold text-slate-900">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-slate-600">{item.a}</p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
