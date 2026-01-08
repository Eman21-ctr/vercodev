KONSEP LANDING PAGE VERCO.DEV
OVERVIEW:
Tujuan: Lead generation + brand awareness
Target: UMKM Indonesia yang butuh digitalisasi terjangkau
CTA Utama: Isi form konsultasi gratis
Tech Stack: React + Tailwind (bisa deploy ke Vercel gratis)
Form: Google Form embedded atau Typeform
Ikon: Heroicons Solid 

STRUKTUR HALAMAN (Sections)
NAVIGATION BAR (Sticky)
[LOGO verco.dev]                    [Layanan] [Portfolio] [Harga] [Kontak]
                                                          [Konsultasi Gratis →]

Detail:
Background: White dengan shadow saat scroll
Logo: Versi horizontal dengan tagline kecil
CTA Button: Hijau (#10B981) - prominent
Mobile: Hamburger menu

SECTION 1: HERO (Above the fold - Most important!)
Layout:
┌─────────────────────────────────────────────────────┐
│                                                     │
│  [Left 50%]                    [Right 50%]         │
│                                                     │
│  Digitalisasi UMKM              [HERO IMAGE]       │
│  Tanpa Ribet,                   - Screenshot app   │
│  Tanpa Mahal                    - Mockup devices   │
│                                 - Illustration     │
│  Aplikasi custom untuk usaha                       │
│  kamu mulai dari Rp 2.5 juta                      │
│                                                     │
│  [Konsultasi Gratis →]  [Lihat Portfolio]         │
│                                                     │
│  ⭐⭐⭐⭐⭐                                          │
│  "Aplikasi kasir dari verco.dev                   │
│   bantu usaha saya lebih efisien!"                │
│   - Budi, Pemilik Toko Berkah                     │
│                                                     │
└─────────────────────────────────────────────────────┘

Detail:
Headline: Bold, 48-56px, dark color
Subheadline: 18-20px, grey color
CTA Primary: Hijau besar dengan shadow, hover effect
CTA Secondary: Outline button
Social Proof: Mini testimonial + rating bintang
Background: Gradient subtle (biru muda ke putih)
Copy variations:
"Aplikasi Custom untuk UMKM, Harga Teman"
"Digitalisasi Usaha Mulai Rp 2.5 Juta"
"Software House untuk UMKM yang Gak Bikin Boncos"

SECTION 2: MASALAH (Problem Statement)
Layout: 3 Kolom
┌─────────────────────────────────────────────────────┐
│         Kenapa UMKM Butuh Aplikasi Custom?          │
│                                                     │
│  [Icon 📝]          [Icon 💸]        [Icon 📊]     │
│  Pencatatan         Software         Laporan       │
│  Manual Ribet       Mahal            Susah         │
│                                                     │
│  Nota hilang,       Subscription     Excel ribet,  │
│  stok ngaco,        ratusan ribu     laporan lama  │
│  lupa piutang       per bulan        bikinnya      │
└─────────────────────────────────────────────────────┘

Detail:
Background: Light grey (#F9FAFB)
Icons: Large, colorful (bisa pakai lucide-react atau heroicons)
Text: Pain points yang relatable

SECTION 3: SOLUSI (How We Solve It)
Layout: Left-Right Alternating
┌─────────────────────────────────────────────────────┐
│                                                     │
│  [Screenshot App]    Aplikasi Custom                │
│   (Image kiri)       Sesuai Kebutuhan              │
│                                                     │
│                      Dibuat khusus untuk usaha      │
│                      kamu. Fitur yang dibutuhkan    │
│                      aja, gak ada yang gak kepake   │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│   Harga Terjangkau   [Screenshot App]              │
│                       (Image kanan)                 │
│   Mulai 2.5 juta                                   │
│   one-time payment.                                │
│   Atau langganan                                   │
│   cuma 50-99rb/bulan                               │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  [Screenshot App]    Support Lokal                  │
│   (Image kiri)                                      │
│                      WA langsung sama               │
│                      developer. Bahasa              │
│                      Indonesia, fast response       │
│                                                     │
└─────────────────────────────────────────────────────┘

Detail:
Images: Real screenshots dari app kamu (Thangun Afa, Laundry)
Animation: Fade in saat scroll (intersection observer)
Icons: Checkmarks hijau untuk bullet points

SECTION 4: LAYANAN (Services)
Layout: 3 Cards
┌─────────────────────────────────────────────────────┐
│                  Layanan Kami                       │
│                                                     │
│ ┌───────────┐  ┌───────────┐  ┌───────────┐      │
│ │ Custom    │  │ SaaS      │  │ Konsultasi│      │
│ │ Dev       │  │ Ready     │  │ Digital   │      │
│ │           │  │           │  │           │      │
│ │ Mulai     │  │ Mulai     │  │ Gratis    │      │
│ │ 2.5 juta  │  │ 50rb/bln  │  │           │      │
│ │           │  │           │  │           │      │
│ │ [Detail→] │  │ [Detail→] │  │ [Mulai→]  │      │
│ └───────────┘  └───────────┘  └───────────┘      │
└─────────────────────────────────────────────────────┘

Card 1: Custom Development
Icon: Code brackets
Fitur: Aplikasi dibuat khusus, source code milik kamu, unlimited revisi
Cocok untuk: Usaha dengan workflow unik
Harga: 2.5-5 juta (one-time)
CTA: "Konsultasi Gratis"
Card 2: SaaS Ready-to-Use
Icon: Rocket
Fitur: Langsung pakai, update otomatis, support included
Cocok untuk: Kasir, laundry, salon, rental
Harga: 50-99rb/bulan
CTA: "Lihat Demo"
Card 3: Konsultasi Digital
Icon: Lightbulb
Fitur: 30 menit session, analisa kebutuhan, rekomendasi solusi
Cocok untuk: Yang bingung mulai dari mana
Harga: Gratis
CTA: "Book Sekarang"

SECTION 5: PORTFOLIO / CASE STUDIES
Layout: Carousel atau Grid
┌─────────────────────────────────────────────────────┐
│              Project yang Sudah Kami Kerjakan       │
│                                                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐│
│  │[Screenshot] │  │[Screenshot] │  │[Screenshot] ││
│  │             │  │             │  │             ││
│  │ Thangun Afa │  │ Mahkota     │  │ Kasir UMKM  ││
│  │ Kelompok    │  │ Laundry     │  │ (Coming     ││
│  │ Tani        │  │             │  │  Soon)      ││
│  │             │  │             │  │             ││
│  │ [Detail →]  │  │ [Detail →]  │  │ [Detail →]  ││
│  └─────────────┘  └─────────────┘  └─────────────┘│
└─────────────────────────────────────────────────────┘

Per card klik → Modal popup:
Screenshot/video demo
Fitur utama
Masalah yang diselesaikan
Testimoni client (kalau ada)
Tech stack used

SECTION 6: PRICING (Transparent!)
Layout: Comparison Table
┌─────────────────────────────────────────────────────┐
│                  Pilihan Paket                      │
│                                                     │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐    │
│  │ STARTER  │    │ BUSINESS │    │ CUSTOM   │    │
│  │          │    │ ⭐POPULAR│    │ ENTERPRISE│    │
│  ├──────────┤    ├──────────┤    ├──────────┤    │
│  │ 50rb/bln │    │ 99rb/bln │    │ Nego     │    │
│  │          │    │          │    │          │    │
│  │ ✓ 1 user │    │✓ 5 users │    │✓ Custom  │    │
│  │ ✓ Basic  │    │✓ Advanced│    │✓ On-prem │    │
│  │   report │    │  report  │    │✓ SLA     │    │
│  │ ✓ WA     │    │✓ Priority│    │✓ Dedicate│    │
│  │   support│    │  support │    │  support │    │
│  │          │    │          │    │          │    │
│  │[Pilih →] │    │[Pilih →] │    │[Hubungi] │    │
│  └──────────┘    └──────────┘    └──────────┘    │
│                                                     │
│  💡 Custom Development: Mulai 2.5 juta one-time    │
│     [Konsultasi Gratis →]                          │
└─────────────────────────────────────────────────────┘

Detail:
Highlight paket BUSINESS (most popular)
Toggle: Bulanan / Tahunan (show discount)
FAQ mini: "Apa beda Starter vs Business?"

SECTION 7: TESTIMONIALS
Layout: Slider atau Grid 3 kolom
┌─────────────────────────────────────────────────────┐
│           Kata Mereka yang Sudah Pakai              │
│                                                     │
│  ┌─────────────────┐  ┌─────────────────┐         │
│  │ ⭐⭐⭐⭐⭐      │  │ ⭐⭐⭐⭐⭐      │         │
│  │                 │  │                 │         │
│  │ "Aplikasi kasir │  │ "Harga murah,   │         │
│  │  dari verco.dev │  │  kualitas oke.  │         │
│  │  bikin usaha    │  │  Recommended!"  │         │
│  │  saya lebih     │  │                 │         │
│  │  efisien!"      │  │ - Siti, Owner   │         │
│  │                 │  │   Salon Cantik  │         │
│  │ - Budi, Toko    │  │                 │         │
│  │   Berkah        │  │                 │         │
│  └─────────────────┘  └─────────────────┘         │
└─────────────────────────────────────────────────────┘

Detail:
Photo (kalau ada) atau avatar placeholder
Name + business name
Star rating
Quote singkat (max 2-3 kalimat)

SECTION 8: FAQ
Layout: Accordion
┌─────────────────────────────────────────────────────┐
│              Pertanyaan yang Sering Ditanya         │
│                                                     │
│  ▼ Berapa lama proses development?                 │
│    4-6 minggu untuk custom app, tergantung         │
│    kompleksitas. SaaS ready bisa langsung pakai.   │
│                                                     │
│  ▶ Apakah source code milik saya?                  │
│                                                     │
│  ▶ Bagaimana sistem pembayaran?                    │
│                                                     │
│  ▶ Apakah ada biaya maintenance?                   │
│                                                     │
│  ▶ Bisa request fitur tambahan?                    │
│                                                     │
└─────────────────────────────────────────────────────┘

Top 8-10 FAQs:
Berapa lama proses development?
Apakah source code milik saya?
Bagaimana sistem pembayaran?
Apakah ada biaya maintenance?
Bisa request fitur tambahan?
Apakah data saya aman?
Bisa integrasi dengan sistem yang sudah ada?
Apa bedanya custom vs SaaS?
Support-nya gimana?
Area coverage? (Online seluruh Indonesia)

SECTION 9: CTA FINAL (Strong closing!)
Layout: Full-width dengan background bold
┌─────────────────────────────────────────────────────┐
│                                                     │
│         Siap Digitalisasi Usaha Kamu?               │
│                                                     │
│      Konsultasi gratis 30 menit untuk analisa       │
│          kebutuhan dan rekomendasi solusi           │
│                                                     │
│         [Konsultasi Gratis Sekarang →]              │
│                                                     │
│         atau hubungi via WhatsApp                   │
│         [WhatsApp Icon] 0812-xxxx-xxxx              │
│                                                     │
└─────────────────────────────────────────────────────┘

Detail:
Background: Gradient biru ke hijau (brand colors)
Text: White, bold
Button: White background dengan text hijau (contrast)
Urgency: "30 Slot Konsultasi Gratis Bulan Ini" (create FOMO)

FOOTER
┌─────────────────────────────────────────────────────┐
│                                                     │
│  [LOGO]                 LAYANAN         RESOURCES   │
│  verco.dev              Custom Dev      Blog        │
│                         SaaS Ready      Case Study  │
│  Solusi digital         Konsultasi      FAQ         │
│  terjangkau untuk                                   │
│  UMKM Indonesia         TENTANG         KONTAK      │
│                         About Us        Email       │
│                         Portfolio       WhatsApp    │
│                         Career          Instagram   │
│                                                     │
│  © 2025 VERCO.DEV. All rights reserved.            │
│  [Privacy Policy] [Terms of Service]               │
│                                                     │
└─────────────────────────────────────────────────────┘


FORM KONSULTASI (Google Form atau Typeform)
STRUKTUR FORM:
Page 1: Info Kontak
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        Konsultasi Gratis - Step 1/3
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Halo! Mari kenalan dulu 👋

1. Nama Lengkap: *
   [__________________]

2. Nama Usaha/Bisnis: *
   [__________________]

3. Nomor WhatsApp: * (untuk follow up)
   [__________________]

4. Email: (optional)
   [__________________]

                      [Lanjut →]

Page 2: Info Bisnis
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        Konsultasi Gratis - Step 2/3
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Ceritakan tentang usaha kamu

5. Jenis Usaha: *
   ○ Toko/Retail
   ○ Warung Makan/Restoran
   ○ Salon/Barbershop
   ○ Laundry
   ○ Rental (mobil/motor/alat)
   ○ Jasa (fotografi, event, dll)
   ○ Koperasi/Kelompok Usaha
   ○ Lainnya: [_______]

6. Sudah berapa lama usaha berjalan?
   ○ Baru mulai (< 6 bulan)
   ○ 6 bulan - 1 tahun
   ○ 1-3 tahun
   ○ 3+ tahun

7. Berapa jumlah karyawan/anggota?
   ○ Solo (hanya saya)
   ○ 2-5 orang
   ○ 6-10 orang
   ○ 10+ orang

                      [Lanjut →]

Page 3: Kebutuhan
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        Konsultasi Gratis - Step 3/3
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Apa yang kamu butuhkan?

8. Aplikasi apa yang kamu butuhkan? *
   ☐ Kasir/POS
   ☐ Manajemen Stok/Inventory
   ☐ Booking/Jadwal
   ☐ Keuangan/Akuntansi
   ☐ CRM (Customer Management)
   ☐ Laporan & Analytics
   ☐ Lainnya: [_______]

9. Masalah utama yang ingin diselesaikan: *
   [Text area - ceritakan masalah kamu]
   
   Contoh: "Pencatatan manual sering salah, susah 
   bikin laporan bulanan, lupa piutang customer"

10. Budget yang kamu siapkan: *
    ○ < 2 juta (SaaS subscription cocok)
    ○ 2-5 juta (Custom development basic)
    ○ 5-10 juta (Custom development advanced)
    ○ 10 juta+ (Enterprise solution)
    ○ Belum tahu (butuh konsultasi)

11. Kapan ingin mulai menggunakan aplikasi?
    ○ Secepatnya (urgent)
    ○ 1-2 bulan ke depan
    ○ 3-6 bulan ke depan
    ○ Masih survey dulu

12. Catatan tambahan: (optional)
    [Text area]

                      [Submit →]

Thank You Page:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            Terima Kasih! 🎉
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Form kamu sudah kami terima!

Kami akan hubungi kamu via WhatsApp dalam 
1x24 jam (hari kerja) untuk:

✓ Diskusi kebutuhan lebih detail
✓ Rekomendasi solusi terbaik
✓ Estimasi harga & timeline
✓ Demo aplikasi (kalau butuh)

Sambil menunggu, kamu bisa:
→ Lihat portfolio kami
→ Baca case study
→ Follow Instagram @verco.dev

[Kembali ke Homepage]
