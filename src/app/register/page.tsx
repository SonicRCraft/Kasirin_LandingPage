'use client'

import { Suspense, useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  Crown,
  Eye,
  EyeOff,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Store,
  UserPlus,
} from 'lucide-react'
import { BrandMark } from '@/components/BrandMark'

const WEB_KASIR_URL = process.env.NEXT_PUBLIC_WEB_KASIR_URL || 'http://localhost:5173'
const rawApiBase = process.env.NEXT_PUBLIC_API_BASE_URL
const API_BASE_URL = rawApiBase === '__SAME_ORIGIN__' ? '' : (rawApiBase || 'http://127.0.0.1:8000')

type TierCode = 'trial' | 'reguler' | 'premium'

const ADDON_PRICE = 15000

const TIER_INFO: Record<
  TierCode,
  {
    planCode: 'biasa' | 'premium'
    mode: 'trial' | 'paid'
    name: string
    badge: string
    priceLabel: string
    priceNum: number
    seats: number
    canAddUsers: boolean
    description: string
  }
> = {
  trial: {
    planCode: 'biasa',
    mode: 'trial',
    name: 'Free Trial (14 Hari)',
    badge: 'Gratis 14 Hari',
    priceLabel: 'Rp 0',
    priceNum: 0,
    seats: 1,
    canAddUsers: false,
    description:
      'Coba fitur kasir POS, cetak struk thermal & PDF WhatsApp gratis 14 hari. Hanya untuk 1 akun Pemilik Toko (tidak bisa menambah user).',
  },
  reguler: {
    planCode: 'biasa',
    mode: 'paid',
    name: 'Paket Reguler',
    badge: '30 Hari',
    priceLabel: 'Rp 49.000 / bulan',
    priceNum: 49000,
    seats: 5,
    canAddUsers: true,
    description:
      'Untuk warung sembako & toko kelontong. Termasuk Shift Blind Close, Buku Kasbon WA, 5 user dasar (Owner & Kasir) & bisa tambah slot user.',
  },
  premium: {
    planCode: 'premium',
    mode: 'paid',
    name: 'Paket Premium',
    badge: 'Lengkap · 30 Hari',
    priceLabel: 'Rp 149.000 / bulan',
    priceNum: 149000,
    seats: 15,
    canAddUsers: true,
    description:
      'Untuk toko berkembang. Termasuk 15 user dasar (Owner, Kasir & Admin Gudang), EOQ & ROP, Kartu Stok, PO, serta dapat menambah slot user sekaligus.',
  },
}

const FIELD_LABELS: Record<string, string> = {
  tenant_name: 'Nama Toko / Warung',
  subdomain: 'Alamat Subdomain Kios',
  business_type: 'Jenis Usaha',
  phone: 'No. HP / WhatsApp',
  address: 'Alamat Toko',
  full_name: 'Nama Lengkap Pemilik',
  username: 'Username Login',
  email: 'Email',
  password: 'Password',
  plan_code: 'Paket Langganan',
}

function parseRegistrationErrors(status: number, data: any): string[] {
  if (!data) {
    return [`Gagal menghubungi server (HTTP ${status}). Pastikan server backend sedang aktif.`]
  }
  const detail = data.detail
  if (Array.isArray(detail)) {
    return detail.map((item: any) => {
      const loc = Array.isArray(item.loc) ? item.loc[item.loc.length - 1] : ''
      const label = FIELD_LABELS[String(loc)] || String(loc)
      const msg = String(item.msg || 'Format tidak valid')
        .replace('String should have at least ', 'minimal ')
        .replace(' characters', ' karakter')
        .replace('value is not a valid email address', 'format email tidak valid')
      return `${label}: ${msg}`
    })
  }
  if (detail && typeof detail === 'object' && detail.message) {
    return [String(detail.message)]
  }
  if (typeof detail === 'string') {
    return [detail]
  }
  return [`Registrasi gagal (HTTP ${status}). Periksa kembali seluruh kolom isian Anda.`]
}

function RegisterFlow() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const rawPlan = searchParams.get('plan')
  const rawMode = searchParams.get('mode')

  const hasPlanParam = rawPlan === 'biasa' || rawPlan === 'premium' || rawPlan === 'trial'
  const initialTier: TierCode =
    rawPlan === 'premium'
      ? 'premium'
      : rawMode === 'paid'
        ? 'reguler'
        : 'trial'

  const [selectedTier, setSelectedTier] = useState<TierCode>(initialTier)
  const [extraUsers, setExtraUsers] = useState(0)

  const [tenantName, setTenantName] = useState('')
  const [subdomain, setSubdomain] = useState('')
  const [subdomainTouched, setSubdomainTouched] = useState(false)
  const [subdomainStatus, setSubdomainStatus] = useState<{
    checking: boolean
    available: boolean | null
    message: string
  }>({ checking: false, available: null, message: '' })

  const [businessType, setBusinessType] = useState('kelontong')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [fullName, setFullName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<string[]>([])

  const [step, setStep] = useState<'form' | 'payment' | 'waiting_approval' | 'active'>('form')
  const [proofFile, setProofFile] = useState<File | null>(null)
  const [accessToken, setAccessToken] = useState('')
  const [registeredSlug, setRegisteredSlug] = useState('')
  const [registeredEmail, setRegisteredEmail] = useState('')
  const [invoiceNumber, setInvoiceNumber] = useState('')
  const [invoiceAmount, setInvoiceAmount] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState<'qris' | 'transfer_bank'>('qris')

  useEffect(() => {
    if (rawPlan === 'premium') {
      setSelectedTier('premium')
    } else if (rawPlan === 'biasa') {
      setSelectedTier(rawMode === 'paid' ? 'reguler' : 'trial')
    }
  }, [rawPlan, rawMode])

  useEffect(() => {
    if (!subdomainTouched) {
      const autoSlug = tenantName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 32)
      setSubdomain(autoSlug)
    }
  }, [tenantName, subdomainTouched])

  useEffect(() => {
    const clean = subdomain.trim().toLowerCase()
    if (!clean || clean.length < 3) {
      setSubdomainStatus({
        checking: false,
        available: null,
        message: clean.length > 0 ? 'Subdomain minimal 3 karakter.' : '',
      })
      return
    }
    const timer = setTimeout(async () => {
      setSubdomainStatus({ checking: true, available: null, message: 'Mengecek ketersediaan...' })
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/v1/tenant/check-subdomain?slug=${encodeURIComponent(clean)}`,
        )
        const data = await res.json().catch(() => null)
        if (res.ok && data) {
          setSubdomainStatus({
            checking: false,
            available: Boolean(data.available),
            message: String(data.message || ''),
          })
        } else {
          setSubdomainStatus({
            checking: false,
            available: false,
            message: 'Gagal memeriksa ketersediaan subdomain.',
          })
        }
      } catch {
        setSubdomainStatus({
          checking: false,
          available: false,
          message: 'Tidak dapat terhubung ke server untuk cek subdomain.',
        })
      }
    }, 350)
    return () => clearTimeout(timer)
  }, [subdomain])

  function selectTier(tier: TierCode) {
    setSelectedTier(tier)
    if (tier === 'trial') {
      setExtraUsers(0)
      router.replace('/register?plan=biasa&mode=trial', { scroll: false })
    } else if (tier === 'reguler') {
      router.replace('/register?plan=biasa&mode=paid', { scroll: false })
    } else {
      router.replace('/register?plan=premium&mode=paid', { scroll: false })
    }
  }

  const tierMeta = useMemo(() => TIER_INFO[selectedTier], [selectedTier])
  const effectiveExtraUsers = tierMeta.canAddUsers ? extraUsers : 0
  const addonTotal = effectiveExtraUsers * ADDON_PRICE
  const grandTotal = tierMeta.priceNum + addonTotal
  const totalSeats = tierMeta.seats + effectiveExtraUsers

  // 1. Guard: User belum memilih paket dari halaman utama -> arahkan ke /#harga
  if (!hasPlanParam) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <div className="rounded-2xl border border-amber-200 bg-white p-8 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold text-slate-900">
            Anda belum memilih paket KiosHub
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Untuk mendaftarkan toko dan membuka akses aplikasi WebKasir, Anda wajib memilih paket{' '}
            <strong>Free Trial (14 Hari)</strong>, <strong>Reguler</strong>, atau{' '}
            <strong>Premium</strong> terlebih dahulu.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="/#harga"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 hover:bg-blue-700"
            >
              Pilih Paket di Halaman Utama <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={`${WEB_KASIR_URL}/login`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Sudah Punya Akun? Masuk
            </a>
          </div>
        </div>
      </div>
    )
  }

  function validateClient(): string[] {
    const errs: string[] = []
    if (tenantName.trim().length < 2) {
      errs.push('Nama Toko / Warung minimal 2 karakter.')
    }
    const cleanSub = subdomain.trim().toLowerCase()
    if (
      !cleanSub ||
      cleanSub.length < 3 ||
      !/^[a-z0-9]([a-z0-9-]{1,30}[a-z0-9])?$/.test(cleanSub) ||
      cleanSub.includes('--')
    ) {
      errs.push(
        'Subdomain Kios wajib 3–32 karakter (huruf kecil, angka, dan tanda hubung - tanpa spasi).',
      )
    } else if (subdomainStatus.available === false) {
      errs.push(subdomainStatus.message || 'Subdomain tidak tersedia.')
    }
    if (fullName.trim().length < 2) {
      errs.push('Nama Lengkap Pemilik minimal 2 karakter.')
    }
    if (!/^[a-zA-Z0-9._-]{3,50}$/.test(username.trim())) {
      errs.push(
        'Username Login hanya boleh berisi huruf, angka, titik (.), garis bawah (_), atau tanda hubung (-) sepanjang 3–50 karakter tanpa spasi.',
      )
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.push('Format alamat Email tidak valid (contoh: budi@tokomaju.id).')
    }
    if (password.length < 6) {
      errs.push('Password minimal harus terdiri dari 6 karakter.')
    }
    return errs
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    const clientErrors = validateClient()
    if (clientErrors.length > 0) {
      setErrors(clientErrors)
      return
    }

    setErrors([])
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenant_name: tenantName.trim(),
          subdomain: subdomain.trim().toLowerCase(),
          business_type: businessType,
          phone: phone.trim() || null,
          address: address.trim() || null,
          full_name: fullName.trim(),
          username: username.trim().toLowerCase(),
          email: email.trim().toLowerCase(),
          password,
          plan_code: tierMeta.planCode,
          registration_mode: tierMeta.mode,
          extra_users: effectiveExtraUsers,
        }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) {
        setErrors(parseRegistrationErrors(res.status, data))
        return
      }

      setAccessToken(data.tokens.access_token)
      setRegisteredSlug(data.me.tenant.slug)
      setRegisteredEmail(data.me.user.email)

      if (tierMeta.mode === 'paid' && data.me.subscription_status === 'pending_payment') {
        setInvoiceNumber(data.me.pending_invoice_number || 'SUB-INITIAL')
        setInvoiceAmount(Number(data.me.pending_amount || grandTotal))
        setStep('payment')
      } else {
        setStep('active')
      }
    } catch {
      setErrors([
        'Tidak dapat terhubung ke server KiosHub. Periksa koneksi internet Anda atau pastikan API server berjalan.',
      ])
    } finally {
      setLoading(false)
    }
  }

  async function handleConfirmPayment() {
    if (!proofFile) {
      setErrors(['Silakan unggah bukti transfer (JPG, PNG, atau PDF) terlebih dahulu sebelum mengirim verifikasi.'])
      return
    }
    setErrors([])
    setLoading(true)
    try {
      const fd = new FormData()
      fd.append('payment_method', paymentMethod)
      if (subdomain.trim()) {
        fd.append('desired_subdomain', subdomain.trim().toLowerCase())
      }
      fd.append('file', proofFile)

      const res = await fetch(`${API_BASE_URL}/api/v1/subscriptions/submit-manual-payment`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: fd,
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) {
        setErrors(parseRegistrationErrors(res.status, data))
        return
      }
      if (subdomain.trim()) {
        setRegisteredSlug(subdomain.trim().toLowerCase())
      }
      setStep('waiting_approval')
    } catch {
      setErrors(['Gagal mengirim bukti pembayaran. Silakan coba beberapa saat lagi.'])
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'h-10 w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15'

  const stepIndex = step === 'form' ? 1 : step === 'payment' ? 2 : 3

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 lg:min-h-0 lg:overflow-hidden">
      <div className="mb-4 flex shrink-0 flex-wrap items-center justify-between gap-3">
        <a
          href="/#harga"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-blue-600"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Halaman Utama
        </a>
        <span className="text-xs text-slate-500">
          Sudah punya akun aktif?{' '}
          <a
            href={`${WEB_KASIR_URL}/login`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-600 hover:underline"
          >
            Masuk di WebKasir &rarr;
          </a>
        </span>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-7 lg:min-h-0 lg:grid-cols-12">
        {/* Left Summary Card */}
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                Ringkasan Pembayaran
              </span>
              <span className="text-[11px] font-medium text-slate-500">{tierMeta.badge}</span>
            </div>

            <h2 className="mt-3 font-display text-xl font-bold text-slate-900">{tierMeta.name}</h2>
            <p className="mt-1 text-base font-bold text-blue-600 tabular-nums">
              {tierMeta.priceLabel}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">{tierMeta.description}</p>

            {/* Itemized Single-Payment Breakdown */}
            <div className="mt-5 space-y-2 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs">
              <div className="flex items-center justify-between text-slate-600">
                <span>Paket Dasar ({tierMeta.seats} user)</span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  Rp {tierMeta.priceNum.toLocaleString('id-ID')}
                </span>
              </div>

              {tierMeta.canAddUsers && (
                <div className="flex items-center justify-between text-slate-600">
                  <span>Add User (+{effectiveExtraUsers} user)</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    Rp {addonTotal.toLocaleString('id-ID')}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-slate-200 pt-2">
                <span className="font-bold text-slate-800">Total 1 Pembayaran</span>
                <span
                  className={`font-display text-base font-bold tabular-nums ${
                    tierMeta.mode === 'paid' ? 'text-blue-600' : 'text-emerald-600'
                  }`}
                >
                  {tierMeta.mode === 'paid'
                    ? `Rp ${grandTotal.toLocaleString('id-ID')}`
                    : 'Rp 0 (Gratis 14 Hari)'}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
              <div className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Total kuota akun toko: <strong>{totalSeats} user aktif</strong>
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <span>
                  {tierMeta.mode === 'paid'
                    ? 'Paket & slot user aktif setelah pembayaran dikonfirmasi'
                    : 'Free Trial aktif instan untuk 1 akun Pemilik Toko'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form / Payment / Success */}
        <div className="flex flex-col lg:col-span-8 lg:min-h-0">
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:h-full">
            {/* Fixed 3-Step Indicator */}
            <div className="flex shrink-0 items-center gap-2 border-b border-slate-100 px-6 py-4 text-xs sm:px-8">
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                    stepIndex >= 1 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {stepIndex > 1 ? <Check className="h-3.5 w-3.5" /> : '1'}
                </span>
                <span className={stepIndex === 1 ? 'font-bold text-slate-900' : 'text-slate-500'}>
                  Pilih Paket &amp; Data Toko
                </span>
              </div>
              <div className="h-px flex-1 bg-slate-200" />
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                    stepIndex >= 2 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {stepIndex > 2 ? <Check className="h-3.5 w-3.5" /> : '2'}
                </span>
                <span className={stepIndex === 2 ? 'font-bold text-slate-900' : 'text-slate-500'}>
                  {tierMeta.mode === 'paid' ? 'Pembayaran' : 'Aktivasi Trial'}
                </span>
              </div>
              <div className="h-px flex-1 bg-slate-200" />
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                    stepIndex === 3 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  3
                </span>
                <span className={stepIndex === 3 ? 'font-bold text-emerald-700' : 'text-slate-500'}>
                  Masuk WebKasir
                </span>
              </div>
            </div>

            {/* Scrollable Body Area Only */}
            <div className="no-scrollbar flex-1 px-6 py-6 sm:px-8 lg:overflow-y-auto">
            {step === 'form' && (
              <>
                <div className="border-b border-slate-100 pb-6">
                  <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                    Daftar Toko KiosHub
                  </h1>
                  <p className="mt-1 text-sm text-slate-600">
                    Pilih paket yang sesuai kebutuhan toko Anda: <strong>Free Trial</strong>,{' '}
                    <strong>Reguler</strong>, atau <strong>Premium</strong>, lalu tentukan apakah
                    perlu tambahan slot user.
                  </p>

                  {/* 3-Tier Cards: Free Trial, Reguler, Premium */}
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {(
                      [
                        { key: 'trial' as TierCode, icon: Sparkles, title: 'Free Trial', sub: 'Rp 0 · 14 Hari · 1 User' },
                        { key: 'reguler' as TierCode, icon: CreditCard, title: 'Paket Reguler', sub: 'Rp 49rb/bln · 5 User' },
                        { key: 'premium' as TierCode, icon: Crown, title: 'Paket Premium', sub: 'Rp 149rb/bln · 15 User' },
                      ] as const
                    ).map((item) => {
                      const active = selectedTier === item.key
                      const Icon = item.icon
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => selectTier(item.key)}
                          className={`relative flex flex-col justify-between rounded-xl p-3.5 text-left transition-all cursor-pointer focus:outline-none ${
                            active
                              ? 'border-2 border-blue-600 bg-blue-50/70 shadow-2xs'
                              : 'border border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50/70'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div
                              className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                                active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                              }`}
                            >
                              <Icon className="h-3.5 w-3.5" />
                            </div>
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                active
                                  ? 'border-blue-600 bg-blue-600 text-white'
                                  : 'border-slate-300 bg-white'
                              }`}
                            >
                              {active && <Check className="h-2.5 w-2.5" />}
                            </span>
                          </div>
                          <div className="mt-2.5">
                            <p className="text-xs font-bold text-slate-900">{item.title}</p>
                            <p className="mt-0.5 text-[11px] font-medium text-blue-700">{item.sub}</p>
                            <p className="mt-1 text-[10.5px] leading-snug text-slate-600">
                              {item.key === 'trial'
                                ? 'Uji coba fitur dasar untuk 1 Owner saja.'
                                : item.key === 'reguler'
                                  ? 'Kasir, Shift Laci, Kasbon WA, bisa tambah user.'
                                  : 'Semua fitur + EOQ/ROP & gudang, bisa tambah user.'}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {/* Optional Add User Section */}
                  <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-2.5">
                        <UserPlus className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <div>
                          <p className="text-xs font-bold text-slate-900">
                            Add User (Opsional) — Rp 15.000 / user / bulan
                          </p>
                          <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
                            {tierMeta.canAddUsers
                              ? 'Tambahkan slot kasir/staf ekstra sekarang. Biayanya otomatis digabung ke dalam 1 pembayaran paket Anda.'
                              : 'Free Trial hanya untuk 1 akun Pemilik Toko dan tidak dapat menambah user. Pilih Paket Reguler atau Premium untuk menambahkan user.'}
                          </p>
                        </div>
                      </div>

                      {tierMeta.canAddUsers ? (
                        <div className="flex items-center gap-1.5 self-start sm:self-center">
                          <button
                            type="button"
                            onClick={() => setExtraUsers((v) => Math.max(0, v - 1))}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white hover:bg-slate-100 cursor-pointer"
                            aria-label="Kurangi user"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[68px] text-center text-xs font-bold text-slate-900 tabular-nums">
                            +{extraUsers} user
                          </span>
                          <button
                            type="button"
                            onClick={() => setExtraUsers((v) => Math.min(50, v + 1))}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white hover:bg-slate-100 cursor-pointer"
                            aria-label="Tambah user"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setExtraUsers((v) => Math.min(50, v + 5))}
                            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            +5
                          </button>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 shrink-0">
                          <Lock className="h-3 w-3" /> Terkunci di Trial
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {errors.length > 0 && (
                  <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800">
                    <p className="font-bold">Registrasi tidak dapat diproses karena:</p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4">
                      {errors.map((err) => (
                        <li key={err}>{err}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <form className="mt-6 space-y-4" onSubmit={handleRegister}>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Nama Toko / Warung *
                      </label>
                      <input
                        type="text"
                        required
                        value={tenantName}
                        onChange={(e) => setTenantName(e.target.value)}
                        placeholder="Toko Berkah Jaya"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Jenis Usaha
                      </label>
                      <select
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        className={inputClass}
                      >
                        <option value="kelontong">Toko Kelontong</option>
                        <option value="sembako">Warung Sembako</option>
                        <option value="minimarket">Minimarket UMKM</option>
                        <option value="lainnya">Ritel Lainnya</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Alamat Subdomain Kios Anda *
                    </label>
                    <div className="flex items-center overflow-hidden rounded-lg border border-slate-300 bg-slate-50/50 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-600/15">
                      <input
                        type="text"
                        required
                        value={subdomain}
                        onChange={(e) => {
                          setSubdomainTouched(true)
                          setSubdomain(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))
                        }}
                        placeholder="tokoberkah"
                        className="h-10 flex-1 bg-transparent px-3 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                      />
                      <span className="border-l border-slate-200 bg-slate-100 px-3 py-2.5 font-mono text-xs font-semibold text-slate-600">
                        .kioshub.my.id
                      </span>
                    </div>
                    {subdomainStatus.message && (
                      <p
                        className={`mt-1 text-[11px] font-medium ${
                          subdomainStatus.available === true
                            ? 'text-emerald-600'
                            : subdomainStatus.available === false
                              ? 'text-rose-600'
                              : 'text-slate-500'
                        }`}
                      >
                        {subdomainStatus.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        No. HP / WhatsApp Toko
                      </label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="08123456789"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Alamat Toko (untuk Struk)
                      </label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Jl. Merdeka No. 12, Jakarta"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Akun Pemilik (Owner)
                    </p>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Nama Lengkap *
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Budi Santoso"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Username Login * (tanpa spasi)
                        </label>
                        <input
                          type="text"
                          required
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="budiowner"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="budi@tokomaju.id"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Password * (min 6 karakter)
                        </label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Minimal 6 karakter"
                            className={`${inputClass} pr-10`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                            className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-slate-700 cursor-pointer"
                          >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white shadow-sm transition-all disabled:opacity-60 cursor-pointer ${
                      tierMeta.mode === 'paid'
                        ? 'bg-slate-900 hover:bg-slate-800'
                        : 'bg-blue-600 shadow-blue-600/20 hover:bg-blue-700'
                    }`}
                  >
                    {loading ? (
                      'Memproses pendaftaran...'
                    ) : tierMeta.mode === 'paid' ? (
                      <>
                        Daftar &amp; Lanjut Bayar (Rp {grandTotal.toLocaleString('id-ID')}){' '}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Daftar &amp; Aktifkan Free Trial 14 Hari <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}

            {step === 'payment' && (
              <div className="space-y-5">
                <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <Lock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Selesaikan Pembayaran untuk Membuka Aplikasi WebKasir
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Toko <strong>{tenantName}</strong> ({registeredSlug}.kioshub.my.id) sudah dibuat
                      dengan status <strong>Menunggu Pembayaran</strong>. Anda belum dapat masuk ke
                      aplikasi kasir sebelum tagihan ini lunas.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">No. Invoice</span>
                    <span className="font-mono font-semibold text-slate-900">{invoiceNumber}</span>
                  </div>
                  <div className="mt-2 flex justify-between">
                    <span className="text-slate-600">
                      {tierMeta.name} ({tierMeta.seats} user dasar, 30 hari)
                    </span>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      Rp {tierMeta.priceNum.toLocaleString('id-ID')}
                    </span>
                  </div>
                  {effectiveExtraUsers > 0 && (
                    <div className="mt-2 flex justify-between">
                      <span className="text-slate-600">
                        Add User (+{effectiveExtraUsers} slot user)
                      </span>
                      <span className="font-semibold text-slate-900 tabular-nums">
                        Rp {addonTotal.toLocaleString('id-ID')}
                      </span>
                    </div>
                  )}
                  <div className="mt-2 flex justify-between border-t border-slate-200 pt-2">
                    <span className="font-semibold text-slate-900">Total 1 Pembayaran</span>
                    <span className="font-display text-lg font-bold text-blue-600 tabular-nums">
                      Rp {invoiceAmount.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Konfirmasi Subdomain Kios Anda
                  </label>
                  <div className="flex items-center overflow-hidden rounded-lg border border-slate-300 bg-slate-50/50 focus-within:border-blue-600 focus-within:bg-white">
                    <input
                      type="text"
                      value={subdomain}
                      onChange={(e) => {
                        setSubdomainTouched(true)
                        setSubdomain(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))
                      }}
                      className="h-10 flex-1 bg-transparent px-3 font-mono text-sm text-slate-900 focus:outline-none"
                    />
                    <span className="border-l border-slate-200 bg-slate-100 px-3 py-2.5 font-mono text-xs font-semibold text-slate-600">
                      .kioshub.my.id
                    </span>
                  </div>
                  {subdomainStatus.message && (
                    <p
                      className={`mt-1 text-[11px] font-medium ${
                        subdomainStatus.available === true ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {subdomainStatus.message}
                    </p>
                  )}
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold text-slate-700">Metode Pembayaran</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('qris')}
                      className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold cursor-pointer ${
                        paymentMethod === 'qris'
                          ? 'border-2 border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      QRIS Instan (OVO / GoPay / Dana / BCA)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('transfer_bank')}
                      className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold cursor-pointer ${
                        paymentMethod === 'transfer_bank'
                          ? 'border-2 border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      Transfer Bank (BCA / Mandiri / BRI)
                    </button>
                  </div>
                </div>

                {errors.length > 0 && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                    {errors.join(' ')}
                  </div>
                )}

                <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs text-slate-700 space-y-1.5">
                  <p className="font-bold text-slate-900">Instruksi Transfer Manual KiosHub</p>
                  {paymentMethod === 'transfer_bank' ? (
                    <p>
                      Transfer ke <strong>BCA 1234-567-890 a.n. KiosHub Indonesia</strong> sesuai
                      nominal tagihan, lalu unggah bukti transfer di bawah ini.
                    </p>
                  ) : (
                    <p>
                      Scan <strong>QRIS Resmi KiosHub</strong> sesuai nominal tagihan, lalu unggah
                      screenshot bukti pembayaran di bawah ini.
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Upload Bukti Transfer * (JPG, PNG, atau PDF maks 5 MB)
                  </label>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,application/pdf"
                    onChange={(e) => setProofFile(e.target.files?.[0] || null)}
                    className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleConfirmPayment}
                  disabled={loading}
                  className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
                >
                  {loading
                    ? 'Mengunggah bukti pembayaran...'
                    : 'Kirim Bukti Pembayaran untuk Verifikasi Admin'}
                </button>
              </div>
            )}

            {step === 'waiting_approval' && (
              <div className="space-y-5 py-4 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                  <Clock className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Menunggu Persetujuan Admin
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Bukti pembayaran untuk invoice <strong className="font-mono">{invoiceNumber}</strong>{' '}
                    sudah diterima. Akun WebKasir Anda akan terbuka otomatis setelah Admin KiosHub
                    menyetujui pembayaran tersebut.
                  </p>
                </div>

                <div className="mx-auto max-w-md space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-xs">
                  <div className="flex items-center gap-2 font-semibold text-slate-900">
                    <Store className="h-4 w-4 text-blue-600" />
                    <span>{tenantName}</span>
                  </div>
                  <p className="text-slate-600">
                    Alamat Kios:{' '}
                    <span className="font-mono font-semibold text-blue-600">
                      {registeredSlug}.kioshub.my.id
                    </span>
                  </p>
                  <p className="text-slate-600">
                    Email Login: <span className="font-semibold">{registeredEmail}</span>
                  </p>
                  <p className="text-amber-700 font-semibold pt-1">
                    Status: Menunggu Verifikasi Admin KiosHub
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <a
                    href="/"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Kembali ke Halaman Utama
                  </a>
                  <a
                    href={`${WEB_KASIR_URL}/login`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    Coba Login ke WebKasir <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            )}

            {step === 'active' && (
              <div className="space-y-5 py-4 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Toko Anda Siap Digunakan!
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    {tierMeta.mode === 'paid'
                      ? `Pembayaran ${tierMeta.name}${effectiveExtraUsers > 0 ? ` + ${effectiveExtraUsers} Add User` : ''} berhasil dikonfirmasi untuk 30 hari.`
                      : 'Free Trial 14 hari sudah aktif untuk 1 akun Pemilik Toko.'}
                  </p>
                </div>

                <div className="mx-auto max-w-md space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-xs">
                  <div className="flex items-center gap-2 font-semibold text-slate-900">
                    <Store className="h-4 w-4 text-blue-600" />
                    <span>{tenantName}</span>
                  </div>
                  <p className="text-slate-600">
                    Alamat Kios:{' '}
                    <span className="font-mono font-semibold text-blue-600">
                      {registeredSlug}.kioshub.my.id
                    </span>
                  </p>
                  <p className="text-slate-600">
                    Email Login: <span className="font-semibold">{registeredEmail}</span>
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href={`${WEB_KASIR_URL}/login`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 hover:bg-blue-700"
                  >
                    Masuk ke Aplikasi WebKasir <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-blue-50/50 via-[#F8FAFC] to-[#F8FAFC] text-slate-900 lg:h-screen lg:overflow-hidden">
      <header className="shrink-0 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="/" className="flex items-center gap-2.5">
            <BrandMark className="h-8 w-8" />
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
                Kios<span className="text-blue-600">Hub</span>
              </span>
              <span className="hidden rounded-full border border-blue-100 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700 sm:inline-flex">
                Hub Kios &amp; POS
              </span>
            </div>
          </a>
          <a
            href={`${WEB_KASIR_URL}/login`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Masuk WebKasir
          </a>
        </div>
      </header>

      <Suspense
        fallback={
          <div className="mx-auto max-w-xl px-4 py-16 text-center text-sm text-slate-500">
            Memuat formulir pendaftaran KiosHub...
          </div>
        }
      >
        <RegisterFlow />
      </Suspense>
    </div>
  )
}
