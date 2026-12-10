'use client'

import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'

interface SampleProduct {
  id: string
  name: string
  supplier: string
  unit: string
  costPrice: number
  orderingCost: number
  defaultDaily: number
  defaultLeadTime: number
  currentStock: number
}

const SAMPLES: SampleProduct[] = [
  {
    id: 'minyak',
    name: 'Minyak Goreng 2L',
    supplier: 'Agen Sembako Jaya',
    unit: 'pouch',
    costPrice: 31500,
    orderingCost: 25000,
    defaultDaily: 6,
    defaultLeadTime: 2,
    currentStock: 14,
  },
  {
    id: 'beras',
    name: 'Beras Pandan 5kg',
    supplier: 'UD Padi Makmur',
    unit: 'sak',
    costPrice: 64000,
    orderingCost: 40000,
    defaultDaily: 4,
    defaultLeadTime: 3,
    currentStock: 15,
  },
  {
    id: 'gula',
    name: 'Gula Pasir 1kg',
    supplier: 'CV Manis Sejahtera',
    unit: 'bungkus',
    costPrice: 15500,
    orderingCost: 15000,
    defaultDaily: 9,
    defaultLeadTime: 2,
    currentStock: 21,
  },
]

function formatIDR(val: number): string {
  return `Rp ${Math.round(val).toLocaleString('id-ID')}`
}

export function EoqPreviewSection() {
  const [selectedId, setSelectedId] = useState<string>('minyak')
  const active = SAMPLES.find((s) => s.id === selectedId) ?? SAMPLES[0]

  const [dailySales, setDailySales] = useState<number>(active.defaultDaily)
  const [leadTime, setLeadTime] = useState<number>(active.defaultLeadTime)

  function handleSelectSample(item: SampleProduct) {
    setSelectedId(item.id)
    setDailySales(item.defaultDaily)
    setLeadTime(item.defaultLeadTime)
  }

  const calc = useMemo(() => {
    const annualDemand = dailySales * 365
    const holdingCost = active.costPrice * 0.2
    const eoq = Math.max(
      1,
      Math.ceil(Math.sqrt((2 * annualDemand * active.orderingCost) / Math.max(1, holdingCost))),
    )
    const safetyStock = Math.max(2, Math.ceil(dailySales * 1.5))
    const rop = Math.ceil(dailySales * leadTime + safetyStock)
    const needRestock = active.currentStock <= rop
    return { eoq, rop, safetyStock, needRestock }
  }, [active, dailySales, leadTime])

  return (
    <section id="eoq-rop" className="border-y border-slate-800 bg-[#0F172A] py-20 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              Paket Premium · Hitung Kulakan Otomatis
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Tahu kapan harus kulakan, dan berapa jumlah paling hemat.
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Di warung, masalah terbesar biasanya dua: barang laris mendadak kosong saat ramai,
              atau modal habis menumpuk di barang yang lambat laku. Kasirin membaca histori
              penjualan kasir untuk menghitung <strong className="text-white">ROP</strong> (batas
              aman stok) dan <strong className="text-white">EOQ</strong> (jumlah pesan optimal)
              secara otomatis.
            </p>

            <div className="space-y-4 border-t border-slate-800 pt-5 text-sm">
              <div>
                <p className="font-semibold text-white">Cukup 3 angka sederhana dari pemilik toko</p>
                <p className="mt-1 text-slate-400">
                  Harga beli dari agen, estimasi ongkos kulakan per kirim, dan berapa hari barang
                  biasanya sampai. Sisanya dihitung sistem.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Langsung jadi Draft Purchase Order (PO)</p>
                <p className="mt-1 text-slate-400">
                  Begitu stok menyentuh batas ROP, muncul pengingat di dashboard. Satu klik langsung
                  mengisi jumlah pesanan sesuai saran EOQ.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-6 sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-400">
                  Simulator Interaktif Barang Warung
                </p>
                <p className="mt-0.5 text-sm text-slate-300">
                  Pilih barang &amp; geser angka harian untuk melihat hasil hitung
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSample(item)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      selectedId === item.id
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-700 bg-slate-950 text-slate-300 hover:text-white'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Rata-rata laku per hari</span>
                  <span className="font-semibold text-white tabular-nums">
                    {dailySales} {active.unit}/hari
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={25}
                  value={dailySales}
                  onChange={(e) => setDailySales(Number(e.target.value))}
                  className="mt-3 w-full accent-blue-500 cursor-pointer"
                />
                <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                  <span>1</span>
                  <span>25</span>
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Lama kirim supplier</span>
                  <span className="font-semibold text-white tabular-nums">{leadTime} hari</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={7}
                  value={leadTime}
                  onChange={(e) => setLeadTime(Number(e.target.value))}
                  className="mt-3 w-full accent-blue-500 cursor-pointer"
                />
                <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                  <span>1 hari</span>
                  <span>7 hari</span>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 divide-x divide-slate-800 rounded-lg border border-slate-800 bg-slate-950/60">
              <div className="p-4">
                <p className="text-xs text-slate-400">Stok Rak Sekarang</p>
                <p className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
                  {active.currentStock}
                </p>
                <p className="text-xs text-slate-500">{active.unit}</p>
              </div>
              <div className="p-4">
                <p className="text-xs text-slate-400">Titik Pesan (ROP)</p>
                <p
                  className={`mt-1 font-display text-2xl font-bold tabular-nums ${
                    calc.needRestock ? 'text-amber-400' : 'text-white'
                  }`}
                >
                  {calc.rop}
                </p>
                <p className="text-xs text-slate-500">safety stock {calc.safetyStock}</p>
              </div>
              <div className="p-4">
                <p className="text-xs text-emerald-400">Saran Beli (EOQ)</p>
                <p className="mt-1 font-display text-2xl font-bold text-emerald-400 tabular-nums">
                  {calc.eoq}
                </p>
                <p className="text-xs text-slate-500">
                  {formatIDR(active.costPrice)}/{active.unit}
                </p>
              </div>
            </div>

            <div
              className={`mt-5 flex flex-col justify-between gap-3 rounded-lg border px-4 py-3 text-sm sm:flex-row sm:items-center ${
                calc.needRestock
                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                  : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
              }`}
            >
              <span>
                {calc.needRestock
                  ? `Stok (${active.currentStock}) sudah menyentuh ROP (${calc.rop}). Pesan ${calc.eoq} ${active.unit} ke ${active.supplier}.`
                  : `Stok (${active.currentStock}) masih di atas batas ROP (${calc.rop}). Belum perlu kulakan hari ini.`}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold">
                Draft PO <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
