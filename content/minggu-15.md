---
week: 15
title: >-
  Finalisasi Rental Mobil Bali, Dynamic Add-on Theme Tokens, dan Integrasi List
  Template
title_en: >-
  Bali Car Rental Handover, Dynamic Add-on Theme Tokens, and Template List
  Integration
period: 30 November - 6 Desember 2026
period_en: 30 November - 6 December 2026
date: '2026-12-06'
summary: >-
  Merombak dan menyerahkan website Rental Mobil Bali untuk deployment, merevisi
  frontend Alisha Rent, membangun dukungan dynamic add-on berbasis theme tokens
  (slot Video Greeting) pada Designer Workspace, serta mengintegrasikan API
  daftar template pada menu Template Management dan merge ke branch develop.
summary_en: >-
  Pivoted and handed over the Bali Car Rental website for deployment, refined
  Alisha Rent frontend layouts, built dynamic add-on theme token support (Video
  Greeting slots) in Designer Workspace, and integrated Template Management API
  fetching with merges to develop.
focus:
  - Handover Rental Mobil Bali
  - Dynamic Add-on Theme Tokens
  - Integrasi API Template Management
focus_en:
  - Bali Car Rental Handover
  - Dynamic Add-on Theme Tokens
  - Template Management API
images:
  - src: /images/logbook/minggu-15-foto-01-mxnhqgp8.jpg
    figureCode: FIG 15.1
    caption: >-
      Antarmuka Designer Workspace InviteU dengan fitur dynamic add-on (slot
      Video Greeting) berbasis theme tokens JSON
    caption_en: >-
      InviteU Designer Workspace UI featuring dynamic add-on slots (Video
      Greeting) styled automatically via JSON theme tokens
    dateLabel: 30 Nov - 6 Des 2026
    dateLabel_en: 30 Nov - 6 Dec 2026
    placeholderTag: Designer Workspace & Add-on
    placeholderTag_en: Designer Workspace & Add-ons
  - src: /images/logbook/minggu-15-foto-02-mxnhr5a6.jpg
    figureCode: FIG 15.2
    caption: >-
      Integrasi fetching API daftar template pada menu Template Management dan
      sinkronisasi branch develop
    caption_en: >-
      Template Management API fetching integration and develop branch merge
      verification
    dateLabel: 4 - 5 Des 2026
    dateLabel_en: 4 - 5 Dec 2026
    placeholderTag: Integrasi API Template
    placeholderTag_en: Template API Integration
---

### Aktivitas Utama

Minggu kelima belas menjadi fase transisi dari penyempurnaan antarmuka menuju integrasi data aktual pada platform **InviteU**, sekaligus penuntasan proyek klien rental kendaraan. Pada Senin dan Selasa (30 November - 1 Desember 2026), setelah sesi evaluasi bersama mentor, website rental dirombak total dari konsep Rental Motor menjadi **Rental Mobil Bali** lengkap dengan daftar unit mobil, harga sewa, spesifikasi, aset logo, dan video pada hero section hingga akhirnya diserahkan kepada senior untuk proses deployment.

Di paruh kedua pekan, pengembangan **Designer Workspace** InviteU melesat ke fitur **dynamic add-on** (termasuk slot Video Greeting) yang membaca konfigurasi JSON dan menerapkan variabel **theme tokens** (warna dan tipografi) secara otomatis mengikuti gaya setiap desain template. Pekerjaan dilanjutkan dengan merge kode ke branch `develop`, integrasi **fetching API** daftar template pada menu **Template Management**, serta pengujian kestabilan responsif lintas layar sambil menyelesaikan revisi tampilan dan spesifikasi kendaraan pada website **Alisha Rent**.

### Alat & Metode

- **Dynamic Add-on & Theme Tokens JSON:** Pembacaan konfigurasi slot add-on (seperti Video Greeting) dari berkas JSON dan injeksi otomatis variabel warna serta tipografi agar serasi dengan desain template.
- **API Integration (`Template Management`) & Git `develop`:** Pengambilan data daftar template secara dinamis dari layanan backend serta penggabungan kode terstruktur ke branch `develop`.
- **Frontend Proyek Klien (Astro & Laravel):** Finalisasi landing page Rental Mobil Bali hingga handover deployment serta revisi responsivitas dan data armada pada website Alisha Rent.

### Hasil & Progres

- Website **Rental Mobil Bali** rampung diperbarui (katalog unit, harga sewa, spesifikasi, logo, dan hero video) dan resmi diserahkan kepada senior untuk deployment per 1 Desember 2026.
- Fitur **dynamic add-on berbasis theme tokens** pada Designer Workspace selesai diimplementasikan dan teruji pada alur pratinjau template.
- Integrasi **fetching API** daftar template pada menu Template Management berjalan dinamis, kode telah di-merge ke branch `develop`, dan revisi frontend Alisha Rent selesai ditindaklanjuti.

### Catatan, Kendala & Solusi

Menghadapi perubahan konsep Rental Motor ke Rental Mobil Bali dalam tenggat dua hari sekaligus menyiapkan integrasi API InviteU menuntut eksekusi yang sangat terfokus. Struktur komponen Astro dan Laravel yang sudah modular mempercepat serah terima deployment pada 1 Desember, sementara pendekatan variabel theme tokens pada JSON membuat komponen add-on InviteU otomatis adaptif tanpa perlu penulisan ulang gaya visual di setiap template.

<!-- en -->

### Key Activities

Week fifteen bridged UI finalization and live data integration on **InviteU** while completing key client vehicle-rental deliverables. On Monday and Tuesday (30 November - 1 December 2026), following a mentor review, the rental site was pivoted from motorbikes to **Bali Car Rental** complete with car fleet listings, pricing, specifications, logo assets, and a hero video before being handed over to seniors for production deployment.

Across the second half of the week, **InviteU Designer Workspace** advanced with **dynamic add-on** support (including Video Greeting slots) that reads JSON configurations and applies **theme tokens** (colors and typography) automatically to match any imported template. Work continued with merging updates into `develop`, integrating **API fetching** for the **Template Management** list, verifying responsive stability across screen sizes, and delivering layout and vehicle specification revisions for **Alisha Rent**.

### Tools & Methods

- **Dynamic Add-ons & JSON Theme Tokens:** Parsing add-on slot definitions (e.g., Video Greeting) from JSON and binding theme color/typography tokens automatically.
- **API Integration (`Template Management`) & Git `develop`:** Dynamic template listing integration with backend services and disciplined merges to `develop`.
- **Client Frontend Delivery (Astro & Laravel):** Bali Car Rental deployment handover plus responsive layout and fleet specification revisions for Alisha Rent.

### Outcomes & Progress

- Completed and handed over **Bali Car Rental** (fleet catalog, rates, specs, logo, and hero video) for deployment on 1 December 2026.
- Delivered **theme-token-driven dynamic add-ons** inside Designer Workspace with verified template preview alignment.
- Connected **Template Management** API fetching, merged frontend updates cleanly to `develop`, and completed Alisha Rent frontend updates.

### Notes, Challenges & Solutions

Executing a two-day pivot to Bali Car Rental while gearing up for InviteU API integration demanded sharp focus. Modular Astro and Laravel components secured on-time deployment handover on 1 December, while JSON theme tokens kept InviteU add-ons visually adaptive without per-template style duplication.
