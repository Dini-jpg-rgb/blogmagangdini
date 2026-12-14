---
week: 16
title: "Integrasi End-to-End Designer Workspace dan Finalisasi Laporan Akhir Magang"
title_en: "End-to-End Designer Workspace Integration and Final Internship Report"
period: "7 - 14 Desember 2026"
period_en: "7 - 14 December 2026"
date: "2026-12-14"
summary: "Menyelesaikan seluruh tahapan pengembangan dan integrasi end-to-end frontend-backend modul Designer Workspace InviteU (autentikasi login/register, validasi role, endpoint metadata, unggah JSON, dan status persetujuan template) serta memfinalkan dokumentasi dan laporan akhir magang bersama mentor dan tim."
summary_en: "Completed all development and end-to-end frontend-backend integration for InviteU's Designer Workspace (login/register auth, role validation, metadata endpoints, JSON upload, and template approval statuses) alongside finalizing the internship documentation and report with mentor and teammates."
focus:
  - "Integrasi End-to-End API"
  - "Autentikasi & Validasi Role"
  - "Finalisasi Laporan Akhir"
focus_en:
  - "End-to-End API Integration"
  - "Auth & Role Validation"
  - "Final Report Completion"
images:
  - src: ""
    figureCode: "FIG 16.1"
    caption: "Integrasi end-to-end frontend-backend Designer Workspace: autentikasi, validasi role, unggah JSON, dan status persetujuan template"
    caption_en: "End-to-end Designer Workspace frontend-backend integration covering auth, role validation, JSON upload, and template approval statuses"
    dateLabel: "7 - 9 Des 2026"
    dateLabel_en: "7 - 9 Dec 2026"
    placeholderTag: "Integrasi End-to-End API"
    placeholderTag_en: "End-to-End API Integration"
  - src: ""
    figureCode: "FIG 16.2"
    caption: "Koordinasi tindak lanjut revisi proyek InviteU dan finalisasi laporan akhir magang bersama mentor dan tim"
    caption_en: "InviteU revision follow-ups and final internship report coordination with mentor and team"
    dateLabel: "10 - 12 Des 2026"
    dateLabel_en: "10 - 12 Dec 2026"
    placeholderTag: "Finalisasi Laporan Akhir"
    placeholderTag_en: "Final Report Wrap-Up"
---

### Aktivitas Utama

Minggu keenam belas menjadi pekan penutup seluruh rangkaian 16 minggu magang di **PT Kumtura Digital Solutions**. Pada awal pekan, seluruh pengembangan antarmuka modul **Designer Workspace** pada platform **InviteU** (finalisasi unggah JSON, validasi metadata, pratinjau responsif, dan manajemen daftar template) resmi dituntaskan, di-commit dan di-push ke branch `develop`, disertai pengaturan konfigurasi lingkungan serta parameter endpoint API.

Memasuki Selasa dan Rabu (8 - 9 Desember 2026), beberapa error teknis pasca penggabungan kode berhasil ditelusuri dan diperbaiki sebelum menyelesaikan **integrasi end-to-end frontend-backend**: mulai dari alur autentikasi login dan register, pengelolaan token sesi, validasi hak akses peran (role), hingga penyambungan endpoint pengiriman metadata, unggah berkas JSON template, serta penarikan daftar dan status persetujuan template dari basis data. Paruh akhir pekan difokuskan pada diskusi koordinasi bersama rekan tim dan mentor lapangan untuk menindaklanjuti poin revisi proyek InviteU serta menyunting, merapikan, dan memfinalkan seluruh kelengkapan **laporan akhir magang**.

### Alat & Metode

- **Integrasi End-to-End Frontend-Backend:** Konfigurasi environment API, integrasi autentikasi login/register beserta token sesi dan validasi role, serta penyambungan endpoint metadata, unggah berkas JSON, dan status persetujuan template.
- **Debugging & Sinkronisasi Git (`develop`):** Penelusuran error pasca-merge, verifikasi respons layanan backend, serta commit dan push berkala ke branch `develop`.
- **Koordinasi Laporan Akhir & Evaluasi Mentor:** Penyelarasan pembagian cakupan peran proyek InviteU, lampiran teknis, tindak lanjut revisi mentor lapangan, serta rekapitulasi kegiatan magang.

### Hasil & Progres

- Modul **Designer Workspace** InviteU rampung dan terintegrasi penuh secara end-to-end dengan layanan backend (autentikasi, validasi role, pengiriman metadata, unggah JSON, dan daftar status persetujuan template) pada branch `develop`.
- Seluruh poin revisi mentor lapangan terhadap proyek InviteU dipetakan dan ditindaklanjuti bersama tim pengembang.
- **Laporan akhir kegiatan magang** selesai disunting, dirapikan tata letaknya, dan diselaraskan dengan seluruh dokumentasi teknis selama 16 minggu pelaksanaan magang.

### Catatan, Kendala & Solusi

Error teknis yang muncul pasca penggabungan kode di awal integrasi sempat berisiko menghambat penyambungan endpoint Designer Workspace. Pendekatan bertahap dimulai dari stabilisasi pasca-merge, fondasi autentikasi dan validasi role, baru kemudian menyambungkan endpoint unggah JSON dan status persetujuan memastikan integrasi selesai bersih pada 9 Desember sehingga tim memiliki waktu memadai untuk menuntaskan revisi mentor dan memfinalkan laporan akhir magang.

<!-- en -->

### Key Activities

Week sixteen marked the culmination of the 16-week internship at **PT Kumtura Digital Solutions**. Early in the week, all frontend development stages for **InviteU's Designer Workspace** (JSON upload, metadata validation, responsive preview, and template list management) were finalized, committed and pushed to `develop`, and paired with API environment and endpoint configuration.

Across Tuesday and Wednesday (8 - 9 December 2026), post-merge technical errors were resolved before executing full **end-to-end frontend-backend integration**: connecting login and register authentication, session tokens, role-based access checks, metadata submission endpoints, JSON template uploads, and dynamic template list and approval status fetching from the database. The closing days centered on coordinating with teammates and the field mentor to address InviteU revision items and edit, polish, and finalize the complete **final internship report**.

### Tools & Methods

- **End-to-End Frontend-Backend Integration:** API environment configuration, login/register auth with session tokens and role guards, plus metadata submission, JSON upload, and approval status endpoints.
- **Post-Merge Debugging & Git (`develop`):** Tracing post-merge issues, validating backend API responses, and pushing verified updates to `develop`.
- **Final Report & Mentor Alignment:** Aligning InviteU role documentation, technical appendices, mentor revision follow-ups, and internship progress records.

### Outcomes & Progress

- Delivered complete end-to-end frontend-backend integration for InviteU's **Designer Workspace** on `develop`.
- Mapped and followed up on all mentor revision items across the InviteU development team.
- Finalized and formatted the **final internship report** aligned with all technical deliverables across the 16-week program.

### Notes, Challenges & Solutions

Post-merge technical errors briefly threatened the integration schedule. Sequencing integration deliberately - stabilizing the merged codebase first, establishing auth and role validation next, and then wiring JSON upload and approval endpoints - produced a clean merge by 9 December and preserved room for mentor revisions and final report polish.
