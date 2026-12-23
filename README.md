# KiosHub Landing Page (`Kasirin_LandingPage`)

Situs marketing publik untuk platform **KiosHub** (`kioshub.my.id`), dibangun dengan **Next.js 15 (App Router)**, **React 19**, **TypeScript**, dan **Tailwind CSS v4**.

Repository: `https://github.com/SonicRCraft/Kasirin_LandingPage.git`

---

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI**: React 19, TypeScript
- **Styling & Ikon**: Tailwind CSS v4 (`@tailwindcss/postcss`), Lucide React

---

## Cara Kerja & Arsitektur

1. **Halaman Marketing & Konversi Pengguna**:
   - Landing page menampilkan informasi produk SaaS POS & manajemen stok UMKM **KiosHub**, simulasi fitur **EOQ / ROP**, kalkulator harga paket & add-on user, serta FAQ.
2. **Integrasi ke Aplikasi WebKasir (`NEXT_PUBLIC_WEB_KASIR_URL`)**:
   - Tombol ajakan (*CTA* seperti **Masuk**, **Daftar Gratis**, dan tombol dari kalkulator paket) mengarahkan pengguna langsung ke URL aplikasi frontend **WebKasir** (`Kasirin_FE`) yang dikonfigurasi melalui environment variable `NEXT_PUBLIC_WEB_KASIR_URL` (default `http://localhost:5173`).
   - Landing page tidak menyimpan kredensial maupun terhubung langsung ke database — seluruh alur autentikasi dan transaksi ditangani oleh WebKasir & Backend API.

### Struktur Folder & Komponen Utama

```text
landing-page/
├── src/
│   ├── app/
│   │   ├── globals.css          # Styling global & konfigurasi Tailwind CSS
│   │   ├── layout.tsx           # Root layout & metadata halaman
│   │   └── page.tsx             # Halaman utama landing page
│   └── components/
│       ├── BrandMark.tsx        # Logo / identitas brand KiosHub
│       ├── EoqPreviewSection.tsx # Preview interaktif perhitungan EOQ & ROP
│       ├── FaqSection.tsx       # Bagian pertanyaan yang sering diajukan (FAQ)
│       ├── Navbar.tsx           # Navigasi atas & CTA ke WebKasir
│       └── PricingCalculator.tsx # Kalkulator estimasi biaya paket & add-on user
├── next.config.ts
├── package.json
└── .env.example
```

---

## Prasyarat

- **Node.js** versi 20 atau lebih baru (disertai **npm**)

---

## Instalasi

### 1. Clone Repository
```bash
git clone https://github.com/SonicRCraft/Kasirin_LandingPage.git
cd Kasirin_LandingPage
```
*(Jika menggunakan monorepo lokal, cukup masuk ke folder `cd landing-page`.)*

### 2. Install Dependencies
```bash
npm install
```

### 3. Konfigurasi Environment (`.env.local`)
Salin `.env.example` menjadi `.env.local` (atau `.env`):

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env.local
```

**Linux / macOS:**
```bash
cp .env.example .env.local
```

Sesuaikan variabel di `.env.local`:

| Variabel | Contoh | Keterangan |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_WEB_KASIR_URL` | `http://localhost:5173` | URL publik aplikasi WebKasir (`Kasirin_FE`) untuk tombol Login/Register |

---

## Cara Menjalankan (Run)

### Mode Development
```bash
npm run dev
```
Aplikasi berjalan di `http://localhost:3000`.

### Build & Jalankan Mode Production
```bash
npm run build
npm run start
```
Server production berjalan di `http://localhost:3000`.
