# Blog Logbook Magang

Website blog logbook magang dwi-bahasa (**ID | EN**) berbasis **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, dan **Markdown (`.md`)** tanpa database, dengan gaya visual *tactile scrapbook* bernuansa biru (`#AED5F5`, `#367ADF`, `#4FACE5`, `#394988`, `#353A4C`).

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` pada browser.

Untuk membangun versi produksi dan memeriksa linter:

```bash
npm run build
npm run lint
```

## Cara Mengisi & Menyesuaikan Konten

1. **Identitas Mahasiswa, Showcase Proyek, dan Refleksi Akhir**
   Edit berkas `lib/site-data.ts` (tersedia untuk versi `id` dan `en`):
   - `studentProfiles`: ubah nama, kampus, fakultas, program studi, posisi magang, profil tempat magang, periode, dan lokasi.
   - `showcaseProjectsByLang`: perbarui daftar studi kasus proyek beserta nomor minggu terkait.
   - `reflectionDataByLang`: perbarui daftar hard skill, soft skill, tantangan & solusi, kesimpulan, serta saran.

2. **Laporan Mingguan (Dwi-Bahasa ID & EN)**
   Edit berkas Markdown di dalam folder `content/minggu-01.md` sampai `content/minggu-19.md` (mencakup 24 Agustus hingga 31 Desember 2026).
   Setiap berkas mendukung frontmatter dwi-bahasa dan slot foto dokumentasi Polaroid:

   ```yaml
   ---
   week: 1
   title: "Judul Fokus Mingguan"
   title_en: "Weekly Focus Title"
   period: "24 - 28 Agustus 2026"
   period_en: "24 - 28 August 2026"
   date: "2026-08-24"
   summary: "Ringkasan singkat fokus minggu ini."
   summary_en: "Brief summary of this week's focus."
   focus: ["Onboarding", "Figma", "WordPress"]
   focus_en: ["Onboarding", "Figma", "WordPress"]
   images:
     - src: "/images/minggu-01-kegiatan.jpg"
       caption: "Keterangan foto dokumentasi kegiatan pertama"
       caption_en: "Caption for the first activity documentation photo"
       dateLabel: "24 - 28 Agu 2026"
       dateLabel_en: "24 - 28 Aug 2026"
     - src: ""
       caption: "Keterangan slot foto dokumentasi kedua"
       caption_en: "Caption for the second activity documentation slot"
       dateLabel: "24 - 28 Agu 2026"
       dateLabel_en: "24 - 28 Aug 2026"
   ---

   ### Aktivitas Utama
   ...isi laporan bahasa Indonesia...

   <!-- en -->

   ### Main Activities
   ...English report content...
   ```

3. **Kegiatan di Luar Magang (`content/kegiatan-luar-magang.json`)**
   Edit berkas `content/kegiatan-luar-magang.json` untuk menambah atau memperbarui kartu aktivitas akademik, pengembangan diri, maupun kegiatan kampus di luar jam magang. Setiap entri memuat `category`, `period`, `title`, `summary`, versi Inggris (`*_en`), serta field `image` dan `imageCaption`.

4. **Helper Upload Foto Khusus Localhost (Otomatis Hilang Saat Production)**
   - Saat dijalankan secara lokal (`npm run dev` di `localhost`), panel **"Localhost Only"** muncul pada halaman detail tiap minggu (`/minggu/minggu-01`, dst.) dan bagian **Kegiatan di Luar Magang**.
   - Pilih file foto (`JPG`, `PNG`, `WebP`, atau `GIF`, maks `10 MB`) dan klik **Simpan ke Lokal**. File akan tersimpan otomatis ke `public/images/logbook/` beserta tombol salin cepat untuk path gambar, snippet frontmatter (`src: "/images/logbook/..."`), atau snippet Markdown.
   - Tempel path tersebut ke `content/minggu-XX.md` atau `content/kegiatan-luar-magang.json`, lalu commit dan push ke Git.
   - Saat di-build untuk production / hosting (`NODE_ENV !== "development"`), panel upload ini **tidak dirender sama sekali** dan endpoint `/api/local-upload` otomatis mengembalikan HTTP `404`.
