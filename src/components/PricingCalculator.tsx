'use client'

import { useState } from 'react'
import { Check, Minus, Plus } from 'lucide-react'

function formatIDR(n: number) {
  return `Rp ${n.toLocaleString('id-ID')}`
}

export function PricingCalculator() {
  const [selectedPlan, setSelectedPlan] = useState<'biasa' | 'premium'>('biasa')
  const [extraUsers, setExtraUsers] = useState(0)

  const basePrice = selectedPlan === 'biasa' ? 49000 : 149000
  const baseUsers = selectedPlan === 'biasa' ? 5 : 15
  const addonPrice = extraUsers * 15000
  const totalMonthly = basePrice + addonPrice
  const totalSeats = baseUsers + extraUsers

  return (
    <section id="harga" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Paket Langganan
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Dua paket jelas, tanpa biaya tersembunyi.
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Uji coba gratis 14 hari tersedia khusus untuk Paket Reguler (Biasa). Paket Premium dapat
            langsung diaktifkan melalui pembelian paket.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Paket Reguler (Biasa) */}
          <div
            onClick={() => setSelectedPlan('biasa')}
            className={`flex cursor-pointer flex-col justify-between rounded-xl border bg-white p-7 transition-colors ${
              selectedPlan === 'biasa'
                ? 'border-blue-600'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Paket Reguler (Biasa)</h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Untuk warung sembako &amp; toko kelontong harian
                  </p>
                </div>
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 tabular-nums">
                  Maks 5 user
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="font-display text-3xl font-bold text-slate-900 tabular-nums">
                  Rp 49.000
                </span>
                <span className="text-sm text-slate-500">/ bulan</span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {[
                  'Kasir POS cepat (Tunai, QRIS, Transfer, Kasbon) + barcode & Offline PWA',
                  'Tutup Shift & Rekonsiliasi Laci Kasir (Blind Close) anti uang selisih',
                  'Buku Kasbon / Piutang Pelanggan + Tagih WhatsApp 1-Klik',
                  'Cetak struk thermal 58/80mm & arsip PDF MinIO kirim WhatsApp',
                  'Subdomain kios sendiri (namatoko.kioshub.my.id) + Audit Log Owner',
                  'Batas 5 akun user aktif (Owner & Kasir + Add-On User)',
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href="/register?plan=biasa&mode=trial"
                className="block w-full rounded-lg border border-slate-900 bg-white py-2.5 text-center text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-900 hover:text-white"
              >
                Uji Coba 14 Hari
              </a>
              <a
                href="/register?plan=biasa&mode=paid"
                className="block w-full rounded-lg bg-slate-900 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Beli Paket Reguler
              </a>
            </div>
          </div>

          {/* Paket Premium */}
          <div
            onClick={() => setSelectedPlan('premium')}
            className={`flex cursor-pointer flex-col justify-between rounded-xl border bg-white p-7 transition-colors ${
              selectedPlan === 'premium'
                ? 'border-blue-600'
                : 'border-blue-200 hover:border-blue-400'
            }`}
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold text-slate-900">Paket Premium</h3>
                    <span className="rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
                      Lengkap
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Untuk toko berkembang dengan kontrol kulakan &amp; laba
                  </p>
                </div>
                <span className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 tabular-nums">
                  Maks 15 user
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="font-display text-3xl font-bold text-blue-600 tabular-nums">
                  Rp 149.000
                </span>
                <span className="text-sm text-slate-500">/ bulan</span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {[
                  'Semua fitur Paket Reguler (Shift Blind Close & Buku Kasbon WA) + logo di struk',
                  'Engine EOQ & ROP otomatis dari histori transaksi kasir',
                  'Peringatan stok kritis (ROP Alert) & 1-klik Draft Purchase Order (PO)',
                  'Kartu stok (Stock Movement), Stock Opname & Master Supplier',
                  'Dashboard estimasi laba kotor (HPP) & nilai aset stok gudang',
                  'Batas 15 akun user aktif (Owner, Kasir & Admin Gudang)',
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-2">
              <a
                href="/register?plan=premium&mode=paid"
                className="block w-full rounded-lg bg-blue-600 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Beli Paket Premium
              </a>
              <p className="text-center text-[11px] text-slate-500">
                Khusus berlangganan langsung (uji coba 14 hari hanya untuk Paket Reguler)
              </p>
            </div>
          </div>
        </div>

        {/* Add-On User Bar */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500">
                Add-On Slot User · Rp 15.000 / user / bulan
              </p>
              <p className="mt-1 text-base font-bold text-slate-900">
                {selectedPlan === 'biasa' ? 'Paket Reguler (5 user)' : 'Paket Premium (15 user)'} +{' '}
                <span className="tabular-nums">{extraUsers}</span> Add-On ={' '}
                <span className="text-blue-600 tabular-nums">{totalSeats} Total User</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setExtraUsers((v) => Math.max(0, v - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white hover:bg-slate-100 cursor-pointer"
                  aria-label="Kurangi user"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[78px] text-center text-xs font-semibold tabular-nums">
                  +{extraUsers} user
                </span>
                <button
                  type="button"
                  onClick={() => setExtraUsers((v) => v + 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white hover:bg-slate-100 cursor-pointer"
                  aria-label="Tambah user"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setExtraUsers((v) => v + 5)}
                  className="ml-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium hover:bg-slate-100 cursor-pointer"
                >
                  +5
                </button>
              </div>

              <div className="min-w-[140px] text-left sm:text-right">
                <p className="text-xs text-slate-500">Total per bulan</p>
                <p className="font-display text-xl font-bold text-slate-900 tabular-nums">
                  {formatIDR(totalMonthly)}
                </p>
              </div>

              <a
                href={
                  selectedPlan === 'biasa'
                    ? extraUsers > 0
                      ? '/register?plan=biasa&mode=paid'
                      : '/register?plan=biasa&mode=trial'
                    : '/register?plan=premium&mode=paid'
                }
                className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                {selectedPlan === 'biasa'
                  ? extraUsers > 0
                    ? 'Beli Paket Reguler'
                    : 'Mulai Uji Coba'
                  : 'Beli Paket Premium'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
