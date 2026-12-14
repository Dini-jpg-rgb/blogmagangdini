---
week: 13
title: 'QA Testing Medispro, Monev Kedua, dan Pivot Arsitektur Import JSON'
title_en: 'Medispro QA Testing, Second Monev, and JSON Import Architecture Pivot'
period: 16 - 22 November 2026
period_en: 16 - 22 November 2026
date: '2026-11-22'
summary: >-
  Menjalankan QA testing Medispro (Front Office dan alur pasien), merencanakan
  konten edukasi Kumtura, menyinkronkan struktur file branch develop,
  melaksanakan Monev kedua bersama dosen pembimbing, menganalisis referensi
  website startup, serta menyederhanakan Designer Workspace menuju mekanisme
  import JSON.
summary_en: >-
  Ran Medispro QA testing (Front Office and patient flow), planned Kumtura
  educational content, synchronized develop branch filenames, completed the
  second Monev with faculty, audited startup design benchmarks, and simplified
  Designer Workspace to a JSON import architecture.
focus:
  - QA Medispro Front Office
  - Monev Kedua & Branch Develop
  - Pivot Import JSON
focus_en:
  - Medispro Front Office QA
  - Second Monev & Develop Sync
  - JSON Import Pivot
images:
  - src: /images/logbook/minggu-13-foto-01-mxnhp8xu.jpg
    figureCode: FIG 13.1
    caption: >-
      Pengujian QA sistem Medispro untuk modul Front Office, antrean online, dan
      check-in pasien
    caption_en: >-
      Medispro QA testing for Front Office, online queueing, and patient
      check-in flows
    dateLabel: 16 - 22 Nov 2026
    dateLabel_en: 16 - 22 Nov 2026
  - src: /images/logbook/minggu-13-foto-02-mxnhpipj.jpg
    figureCode: FIG 13.2
    caption: >-
      Sesi Monitoring dan Evaluasi (Monev) kedua serta keputusan penyederhanaan
      arsitektur ke import JSON
    caption_en: >-
      Second Monitoring and Evaluation (Monev) and architectural pivot toward
      JSON import
    dateLabel: 16 - 22 Nov 2026
    dateLabel_en: 16 - 22 Nov 2026
---

### Aktivitas Utama

Minggu ketiga belas diawali dengan pengujian menyeluruh (QA testing) pada sistem **Medispro** untuk modul Front Office dan alur pasien (simulasi input data, antrean online, check-in online, dan pengarahan antar-stase), dilanjutkan revisi Designer Workspace, riset content plan edukasi media sosial Kumtura, serta pelaporan progres website rental kepada mentor.

Momentum penting terjadi pada Kamis, 19 November 2026 saat dilakukan penyesuaian penamaan serta struktur file demi keamanan sinkronisasi branch `develop`, diikuti pelaksanaan **Monitoring dan Evaluasi (Monev) kedua** bersama dosen pembimbing magang. Menindaklanjuti evaluasi hasil Monev dan analisis desain berbagai website startup berstandar industri, pada Sabtu, 21 November 2026 tim menyepakati keputusan arsitektur krusial: menyederhanakan alur kerja **Designer Workspace** dengan mengganti fitur page builder menjadi mekanisme **import JSON** yang jauh lebih stabil dan cepat terintegrasi.

### Alat & Metode

- **QA Medispro Front Office:** Pengujian end-to-end layanan pasien dari pendaftaran, antrean, check-in online, hingga pengarahan stase.
- **Git Branch Hygiene (`develop`):** Penyelarasan konvensi penamaan dan struktur direktori agar proses merge tidak menimpa kode rekan tim.
- **Monev Kedua & Pivot Arsitektur:** Analisis desain startup dan evaluasi ruang lingkup untuk transisi dari page builder menuju mekanisme import JSON.

### Hasil & Progres

- Pengujian modul Front Office dan alur pasien Medispro selesai dilaksanakan dengan laporan evaluasi terperinci.
- Struktur dan penamaan file frontend berhasil disinkronkan aman ke branch `develop`, dan sesi Monev kedua berjalan lancar.
- Keputusan penyederhanaan Designer Workspace ke skema import JSON disepakati bersama seluruh tim dan siap diimplementasikan di minggu keempat belas.

### Catatan, Kendala & Solusi

Dua tantangan besar muncul di pekan ini: risiko konflik penamaan file saat push ke branch `develop`, serta kompleksitas fitur page builder yang berpotensi mengorbankan jadwal penyelesaian. Penyesuaian struktur file sebelum merge serta keputusan berani mengganti page builder menjadi mekanisme import JSON menjaga kualitas produk dan memastikan proyek selesai tepat waktu.

<!-- en -->

### Key Activities

Week thirteen opened with comprehensive **Medispro** QA testing across the Front Office and patient journey (registration, online queueing, online check-in, and station routing), followed by Designer Workspace updates, Kumtura educational content research, and a mentor check-in on the rental website.

A major milestone arrived on Thursday, 19 November 2026: aligning file naming conventions for safe `develop` branch merging and completing the **second Monitoring and Evaluation (Monev)** with the university supervisor. Acting on Monev feedback and industry startup benchmarks, the team made a pivotal architectural decision on Saturday, 21 November 2026: simplifying **Designer Workspace** by replacing the complex page builder with a reliable **JSON import** workflow.

### Tools & Methods

- **Medispro Front Office QA:** End-to-end patient flow testing covering intake, queueing, online check-in, and station routing.
- **Git Branch Hygiene (`develop`):** Standardizing filenames and folder paths to prevent merge overwrites on shared branches.
- **Second Monev & Architecture Pivot:** Startup UI benchmarking and pragmatic scope simplification from page builder to JSON import.

### Outcomes & Progress

- Completed Front Office and patient journey QA checks on Medispro.
- Safely aligned frontend directory conventions for `develop` and completed the second academic Monev.
- Secured team consensus on transitioning Designer Workspace to a streamlined JSON import workflow for week fourteen.

### Notes, Challenges & Solutions

Two critical risks surfaced this week: filename mismatches risking overwrites on `develop`, and page builder complexity threatening the final delivery window. Standardizing file paths prior to merging and pivoting cleanly to JSON import protected both codebase stability and schedule feasibility.
