import type { Lang } from "./i18n";

/**
 * Data Profil Mahasiswa, Instansi Magang, Karya & Proyek, dan Notulensi Akhir (Dwi-Bahasa ID & EN).
 * Istilah berbahasa Inggris pada teks versi ID ditulis miring menggunakan penanda *...*
 * yang dirender menjadi <em> oleh komponen EditorialText.
 */

export interface StudentProfile {
  name: string;
  initials: string;
  semester: string;
  badgeCode: string;
  university: string;
  faculty: string;
  major: string;
  role: string;
  dailyActivities: string;
  organization: string;
  organizationShort: string;
  organizationPublicSummary: string;
  period: string;
  location: string;
}

export interface ShowcaseProject {
  id: string;
  code: string;
  title: string;
  category: string;
  roleSummary: string;
  timeframe: string;
  relatedWeekNumber: number;
  relatedWeekSlug: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  tools: string[];
  visualCaption: string;
  visualType: "architecture" | "interface" | "documentation";
}

export interface ReflectionData {
  hardSkills: { skill: string; note: string; tools: string[] }[];
  softSkills: { skill: string; note: string; context: string }[];
  challenges: { challenge: string; solution: string; weekRef: string }[];
  conclusion: string;
  adviceForNextStudents: string[];
}

export const studentProfiles: Record<Lang, StudentProfile> = {
  id: {
    name: "Ni Putu Dini Anggreni",
    initials: "DA",
    semester: "Semester 7",
    badgeCode: "KMT-2026-PM",
    university: "Universitas Pendidikan Ganesha",
    faculty: "Fakultas Teknik dan Kejuruan",
    major: "Teknik Informatika / Sistem Informasi",
    role: "Project Manager",
    dailyActivities: "UI/UX Designer & Frontend Developer (Designer Workspace)",
    organization: "Kumtura Digital (PT Kumtura Digital Solutions, Bali)",
    organizationShort: "PT Kumtura Digital Solutions",
    organizationPublicSummary:
      "Agensi digital dan *software house* di Bali yang melayani pembuatan *website*, desain antarmuka (UI/UX), aplikasi web dan seluler, serta pemasaran digital (SEO, GEO, iklan, dan media sosial).",
    period: "24 Agustus - 14 Desember 2026",
    location: "Kumtura Digital, Bali",
  },
  en: {
    name: "Ni Putu Dini Anggreni",
    initials: "DA",
    semester: "Semester 7",
    badgeCode: "KMT-2026-PM",
    university: "Universitas Pendidikan Ganesha",
    faculty: "Faculty of Engineering and Vocational",
    major: "Informatics / Information Systems",
    role: "Project Manager",
    dailyActivities: "UI/UX Designer & Frontend Developer (Designer Workspace)",
    organization: "Kumtura Digital (PT Kumtura Digital Solutions, Bali)",
    organizationShort: "PT Kumtura Digital Solutions",
    organizationPublicSummary:
      "A Bali-based digital agency and software house building websites, UI/UX design, web and mobile applications, and digital marketing (SEO, GEO, ads, and social media).",
    period: "24 August - 14 December 2026",
    location: "Kumtura Digital, Bali",
  },
};

export const internshipStats = {
  totalWeeks: 16,
  totalDays: 113,
  periodId: "24 Agustus - 14 Desember 2026",
  periodEn: "24 August - 14 December 2026",
} as const;

export const studentProfile: StudentProfile = studentProfiles.id;

export const showcaseProjectsByLang: Record<Lang, ShowcaseProject[]> = {
  id: [
    {
      id: "inviteu-b2b-platform",
      code: "PROYEK AKHIR",
      title: "InviteU: Platform Undangan Digital B2B & *Designer Workspace*",
      category: "Manajemen Proyek, UI/UX & *Frontend*",
      roleSummary:
        "Memimpin koordinasi tim sebagai *Project Manager*, mendukung *UI/UX Designer* dalam penyusunan PRD, *flowchart* (Partner, Admin, Designer), dan variasi *template* Figma, serta membangun dan mengintegrasikan modul *frontend* *Designer Workspace* secara *end-to-end*.",
      timeframe: "September - Desember 2026",
      relatedWeekNumber: 16,
      relatedWeekSlug: "minggu-16",
      summary:
        "Platform undangan digital B2B yang memudahkan *partner* menawarkan jasa undangan dengan memilih dan menyesuaikan *template* sesuai kebutuhan klien.",
      problem:
        "Penyedia jasa undangan digital membutuhkan sistem yang memisahkan tugas *Partner*, Admin, dan *Designer* dengan jelas, serta mempermudah pengelolaan variasi *template* dan integrasi *add-on* dinamis tanpa alur penyuntingan yang rumit.",
      approach:
        "Menyusun PRD, diagram alur kerja, dan kriteria kelayakan fitur, merancang variasi *template* di Figma, lalu membangun modul *Designer Workspace* dengan alur *import/export* JSON, formulir *metadata*, dukungan *add-on* berbasis *theme tokens*, *fetching API* daftar *template*, hingga integrasi *end-to-end* autentikasi dan *endpoint* unggah ke *backend*.",
      outcome:
        "Seluruh alur *Designer Workspace* terintegrasi penuh dengan *backend* (autentikasi, validasi *role*, pengiriman *metadata*, unggah berkas JSON, dan status persetujuan *template*) serta digabungkan rapi ke *branch* *develop*.",
      tools: ["PRD & Flowchart", "Figma", "Import/Export JSON", "API Integration"],
      visualCaption:
        "Skema alur kerja *Partner*, Admin, dan integrasi *Designer Workspace* pada platform InviteU.",
      visualType: "interface",
    },
    {
      id: "rental-mobil-bali",
      code: "PROYEK KLIEN",
      title: "*Website* Rental Mobil Bali & Alisha Rent (Astro & Laravel)",
      category: "Pengembangan *Frontend* & Aset Web",
      roleSummary:
        "Merombak konsep dari Rental Motor menjadi Rental Mobil Bali pada Astro & Laravel (katalog unit, harga sewa, spesifikasi, logo, video *hero*), menyerahkan kode untuk *deployment*, serta menyelesaikan revisi antarmuka dan spesifikasi kendaraan pada *website* Alisha Rent.",
      timeframe: "Oktober - Desember 2026",
      relatedWeekNumber: 15,
      relatedWeekSlug: "minggu-15",
      summary:
        "Pengembangan halaman depan layanan sewa kendaraan berbasis Astro dan Laravel yang berubah konsep menjadi Rental Mobil Bali siap *deployment*, dilanjutkan penyempurnaan *frontend* Alisha Rent.",
      problem:
        "Konsep bisnis berubah dari sewa motor menjadi sewa mobil menjelang waktu tayang sehingga katalog kendaraan, daftar harga, spesifikasi, logo, dan video pembuka harus diperbarui menyeluruh dalam waktu singkat.",
      approach:
        "Memanfaatkan komponen Astro dan Laravel yang sudah rapi, melengkapi katalog unit mobil beserta harga dan spesifikasi, mengganti logo serta video *hero section*, lalu memverifikasi responsivitas sebelum diserahkan ke senior untuk *deployment* dan melanjutkan revisi *frontend* Alisha Rent.",
      outcome:
        "*Website* Rental Mobil Bali rampung dan diserahkan untuk *deployment* per 1 Desember 2026, diikuti penyempurnaan responsivitas serta spesifikasi kendaraan pada Alisha Rent.",
      tools: ["Astro", "Laravel", "Optimasi Media", "Responsive UI"],
      visualCaption:
        "Alur pembaruan tampilan Astro dan Laravel hingga tahap serah terima *deployment*.",
      visualType: "architecture",
    },
    {
      id: "qa-dan-digital-marketing",
      code: "OPERASIONAL AGENSI",
      title: "Pengujian QA Medispro & Pemasaran Digital Kumtura",
      category: "Pengujian QA, SEO/GEO & Media Sosial",
      roleSummary:
        "Menguji aplikasi Medispro dan *website* klien, meriset kata kunci *Google Ads* dan SEO/GEO, membuat konten Instagram dan Threads, serta menghubungi mitra *fastboat*.",
      timeframe: "Agustus - November 2026",
      relatedWeekNumber: 7,
      relatedWeekSlug: "minggu-07",
      summary:
        "Tugas harian lintas bidang yang menggabungkan pengecekan kualitas aplikasi (QA), optimasi pencarian (SEO/GEO & *Google Ads*), pembuatan konten media sosial, dan komunikasi mitra.",
      problem:
        "Agensi digital perlu memastikan aplikasi bebas kendala sebelum digunakan klien sekaligus menjaga kehadiran aktif di mesin pencari, ulasan bisnis, dan media sosial.",
      approach:
        "Menyusun daftar uji dan laporan kendala (*bug*) pada Medispro serta *website* klien, mencari kata kunci *Google Ads*, membuat konten geser (*carousel*) Instagram, mengelola Threads dan *Google Review*, serta menghubungi operator *fastboat*.",
      outcome:
        "Kendala penting tercatat jelas untuk diperbaiki tim pengembang, sementara konten pemasaran digital Kumtura terbit rutin membantu jangkauan organik agensi.",
      tools: ["QA Testing", "SEO & GEO", "Google Ads", "Instagram & Threads"],
      visualCaption:
        "Ringkasan praktik pengecekan mutu aplikasi (QA) dan kanal pemasaran digital harian.",
      visualType: "documentation",
    },
  ],
  en: [
    {
      id: "inviteu-b2b-platform",
      code: "CAPSTONE",
      title: "InviteU: B2B Digital Invitation Platform & Designer Workspace",
      category: "Project Management, UI/UX & Frontend",
      roleSummary:
        "Led cross-functional execution as Project Manager, supported UI/UX design across multi-role PRDs, flowcharts, and Figma templates, and built plus integrated the Designer Workspace frontend end-to-end.",
      timeframe: "September - December 2026",
      relatedWeekNumber: 16,
      relatedWeekSlug: "minggu-16",
      summary:
        "A B2B digital invitation platform empowering partners to offer custom invitation services by selecting and editing templates tailored to client needs.",
      problem:
        "Digital invitation providers needed a structured system separating Partner, Admin, and Designer workflows while keeping template variations and dynamic add-ons fast and intuitive.",
      approach:
        "Authored PRDs, workflow diagrams, and acceptance criteria, designed Figma templates, built Designer Workspace with JSON import/export, metadata forms, theme-token add-ons, Template Management API fetching, and full auth plus upload endpoint integration.",
      outcome:
        "Complete end-to-end Designer Workspace frontend-backend integration delivered (auth, role validation, metadata submission, JSON upload, and approval statuses) and merged cleanly into develop.",
      tools: ["PRD & Flowchart", "Figma", "Import/Export JSON", "API Integration"],
      visualCaption:
        "Multi-role architecture across Partner, Admin, and Designer Workspace integration in InviteU.",
      visualType: "interface",
    },
    {
      id: "rental-mobil-bali",
      code: "CLIENT PROJECT",
      title: "Bali Car Rental & Alisha Rent Websites (Astro & Laravel)",
      category: "Frontend Development & Web Assets",
      roleSummary:
        "Pivoted the Astro & Laravel rental site from motorbikes to Bali Car Rental (catalog, pricing, specs, logo, hero video), handed over code for deployment, and refined Alisha Rent UI and vehicle specs.",
      timeframe: "October - December 2026",
      relatedWeekNumber: 15,
      relatedWeekSlug: "minggu-15",
      summary:
        "Astro and Laravel rental landing page pivoted smoothly to a deployment-ready Bali Car Rental website, followed by frontend refinements for Alisha Rent.",
      problem:
        "A late business pivot from motorbikes to cars required updating the entire fleet catalog, pricing tiers, specifications, branding, and hero video under a tight handover timeline.",
      approach:
        "Leveraged modular Astro and Laravel components to refresh fleet catalog data, swap in new logo and hero video assets, verify responsiveness ahead of deployment handover, and refine Alisha Rent pages.",
      outcome:
        "Delivered Bali Car Rental for deployment handover on 1 December 2026 alongside responsive layout and vehicle specification revisions for Alisha Rent.",
      tools: ["Astro", "Laravel", "Media Optimization", "Responsive UI"],
      visualCaption:
        "Astro & Laravel frontend transformation pipeline through deployment handover.",
      visualType: "architecture",
    },
    {
      id: "qa-dan-digital-marketing",
      code: "AGENCY OPS",
      title: "Medispro QA Testing & Kumtura Digital Marketing Campaigns",
      category: "QA Testing, SEO/GEO & Social Media",
      roleSummary:
        "Executed Medispro and client QA test cases, performed SEO/GEO and Google Ads keyword research, designed Instagram carousels, managed Threads, and ran fastboat partner outreach.",
      timeframe: "August - November 2026",
      relatedWeekNumber: 7,
      relatedWeekSlug: "minggu-07",
      summary:
        "Cross-functional daily operations combining structured QA testing, SEO/GEO and Google Ads optimization, social media production, and partner outreach.",
      problem:
        "A growing digital agency needs dependable pre-release QA verification alongside consistent organic visibility across search, reviews, and social channels.",
      approach:
        "Prepared test cases and bug reports for Medispro and client websites, researched Google Ads keywords, crafted Instagram carousels, managed Threads and Google Reviews, and followed up with fastboat operators.",
      outcome:
        "Actionable bug findings accelerated engineering fixes while recurring digital campaigns strengthened Kumtura's organic agency presence.",
      tools: ["QA Testing", "SEO & GEO", "Google Ads", "Instagram & Threads"],
      visualCaption:
        "Daily software QA checklists paired with organic digital marketing channels.",
      visualType: "documentation",
    },
  ],
};

export const reflectionDataByLang: Record<Lang, ReflectionData> = {
  id: {
    hardSkills: [
      {
        skill: "Perencanaan Produk & Dokumen Proyek",
        note: "Menyusun dokumen kebutuhan produk (PRD), profil pengguna (*user persona*), aturan sistem, diagram alur (*flowchart*), dan daftar kelayakan fitur agar desain serta kode InviteU tetap satu arah.",
        tools: ["PRD", "Flowchart", "Task Manager"],
      },
      {
        skill: "Pembuatan *Frontend* & Data JSON",
        note: "Membangun *Designer Workspace* dengan skema *import/export* JSON, menyelesaikan pembaruan tampilan Rental Mobil Bali memakai Astro & Laravel, serta menyesuaikan tema WordPress.",
        tools: ["Astro & Laravel", "Import/Export JSON", "WordPress"],
      },
      {
        skill: "Riset Pembanding & Desain UI di Figma",
        note: "Mempelajari produk sejenis, menyusun kerangka tampilan (*wireframe*), dan merancang 4 *template* undangan digital di Figma agar mudah dilanjutkan tim *frontend*.",
        tools: ["Figma", "Wireframe", "Riset Produk"],
      },
      {
        skill: "Pengujian Mutu (QA) & Pemasaran Digital",
        note: "Menjalankan pengujian dan pencatatan kendala (*bug*) pada Medispro serta *website* klien, sambil mempraktikkan SEO, GEO, *Google Ads*, konten Instagram, Threads, dan *Google Review*.",
        tools: ["QA Testing", "SEO & Google Ads", "Instagram & Threads"],
      },
    ],
    softSkills: [
      {
        skill: "Koordinasi Lintas Peran Sebagai *Project Manager*",
        note: "Menjaga keselarasan antara desainer, *frontend*, dan *backend* selama pengerjaan InviteU serta mengubah masukan mentor dan dosen menjadi langkah kerja yang jelas.",
        context: "Koordinasi Proyek",
      },
      {
        skill: "Siap Beradaptasi di Lingkungan *Software House*",
        note: "Terbiasa berpindah antara mengawal jadwal tim, menulis kode, membuat desain, menguji sistem, hingga menyusun konten pemasaran dalam satu pekan kerja.",
        context: "Ritme Agensi",
      },
      {
        skill: "Laporan Harian & Komunikasi Mitra",
        note: "Kebiasaan menulis laporan harian, presentasi saat evaluasi kampus, serta komunikasi tindak lanjut dengan operator *fastboat* melatih cara bicara yang jelas dan sopan.",
        context: "Komunikasi Kerja",
      },
      {
        skill: "Keputusan Praktis Saat Arah Berubah",
        note: "Menyikapi perubahan konsep dengan tenang, mulai dari menyederhanakan fitur menjadi *import* JSON hingga perubahan konsep Rental Mobil Bali tanpa mengorbankan tenggat waktu.",
        context: "Adaptasi & Solusi",
      },
    ],
    challenges: [
      {
        challenge:
          "Fitur penyusun halaman (*page builder*) di *Designer Workspace* terlalu rumit dan berisiko melewati jadwal evaluasi.",
        solution:
          "Berdiskusi dengan mentor dan dosen untuk menyederhanakan alur menjadi skema *import/export* JSON beserta formulir data yang jauh lebih stabil dan cepat selesai.",
        weekRef: "Minggu Kedua Belas - Keempat Belas",
      },
      {
        challenge:
          "Perubahan konsep mendadak dari *website* Rental Motor menjadi Rental Mobil Bali menjelang waktu serah terima.",
        solution:
          "Memanfaatkan komponen Astro dan Laravel yang sudah rapi untuk mengganti katalog armada, harga sewa, spesifikasi, logo, dan video pembuka tepat waktu sebelum *deployment*.",
        weekRef: "Minggu Kelima Belas",
      },
      {
        challenge:
          "Laptop utama mengalami gangguan daya di tengah pengerjaan *Designer Workspace*.",
        solution:
          "Segera melapor ke mentor untuk penjadwalan perbaikan, lalu mengatur ulang urutan tugas setelah perangkat kembali normal agar target pekan tetap terkejar.",
        weekRef: "Minggu Kesebelas",
      },
    ],
    conclusion:
      "Pengalaman magang selama 16 minggu (24 Agustus - 14 Desember 2026) di PT Kumtura Digital Solutions menunjukkan bahwa bekerja di *software house* menyatukan riset produk, desain antarmuka, rekayasa *frontend* dan integrasi API, pengujian mutu, serta strategi pemasaran. Menjalani peran utama sebagai *Project Manager* serta dukungan *UI/UX Designer* dan *Frontend Developer* (modul *Designer Workspace*) pada platform InviteU hingga integrasi *end-to-end* dan finalisasi laporan akhir memberikan gambaran utuh bagaimana produk digital dibangun dari konsep hingga siap digunakan.",
    adviceForNextStudents: [
      "Biasakan menulis catatan harian dan hasil diskusi mentor sejak minggu pertama agar semua keputusan proyek mudah diingat.",
      "Ambil kesempatan belajar lintas bidang di *software house* untuk memahami hubungan antara desain, kode, pengujian, dan pemasaran.",
      "Terbuka terhadap saran penyederhanaan fitur; langkah yang tepat sasaran sering membantu proyek selesai tepat waktu.",
      "Sampaikan kendala teknis atau perangkat sedini mungkin agar mentor dapat segera membantu mencari solusi.",
    ],
  },
  en: {
    hardSkills: [
      {
        skill: "Product Planning & Project Documentation",
        note: "Authored PRDs, user personas, business rules, flowcharts, and acceptance criteria so InviteU design and engineering stayed aligned.",
        tools: ["PRD", "Flowchart", "Task Manager"],
      },
      {
        skill: "Frontend Development & JSON Workflow",
        note: "Built Designer Workspace around a JSON import/export flow, delivered the Bali Car Rental Astro & Laravel pivot, and customized WordPress themes.",
        tools: ["Astro & Laravel", "Import/Export JSON", "WordPress"],
      },
      {
        skill: "Competitor Research & UI Design in Figma",
        note: "Translated competitor audits into clear wireframes and 4 digital invitation templates in Figma for smooth frontend handoffs.",
        tools: ["Figma", "Wireframe", "Product Research"],
      },
      {
        skill: "Quality Assurance & Digital Marketing",
        note: "Ran Medispro and client QA checks with clear bug reports alongside SEO, GEO, Google Ads keywords, Instagram carousels, Threads, and Google Reviews.",
        tools: ["QA Testing", "SEO & Google Ads", "Instagram & Threads"],
      },
    ],
    softSkills: [
      {
        skill: "Cross-Role Coordination as Project Manager",
        note: "Kept designers, frontend, and backend aligned on InviteU while turning mentor and lecturer feedback into clear next steps.",
        context: "Project Coordination",
      },
      {
        skill: "Adaptability in a Software House",
        note: "Shifted smoothly between team coordination, coding, UI design, testing, and marketing content within the same working week.",
        context: "Agency Rhythm",
      },
      {
        skill: "Daily Reporting & Partner Communication",
        note: "Writing daily progress logs, presenting academic reviews, and following up with fastboat operators sharpened clear professional communication.",
        context: "Workplace Communication",
      },
      {
        skill: "Practical Decisions Under Scope Changes",
        note: "Handled pivots smoothly, from simplifying the editor into JSON import to updating the Bali Car Rental catalog ahead of deadlines.",
        context: "Adaptation & Fixes",
      },
    ],
    challenges: [
      {
        challenge:
          "A full page builder inside Designer Workspace risked exceeding the academic evaluation schedule.",
        solution:
          "Aligned with mentors and lecturers to simplify the flow into JSON import/export paired with metadata forms, making delivery faster and far more reliable.",
        weekRef: "Twelfth - Fourteenth Week",
      },
      {
        challenge:
          "Late concept shift from Bali Motorbike Rental to Bali Car Rental right before handover.",
        solution:
          "Reused modular Astro and Laravel components to swap in the car fleet catalog, pricing, specs, logo, and hero video ahead of deployment handover.",
        weekRef: "Fifteenth Week",
      },
      {
        challenge:
          "Primary work laptop suffered a sudden power failure mid-sprint.",
        solution:
          "Notified mentors promptly for repair leave, then reprioritized Designer Workspace and client tasks upon recovery to protect weekly targets.",
        weekRef: "Eleventh Week",
      },
    ],
    conclusion:
      "My 16-week internship (24 August - 14 December 2026) at PT Kumtura Digital Solutions showed that software house work unites product research, interface design, frontend engineering and API integration, quality assurance, and marketing. Serving primarily as Project Manager while supporting UI/UX Design and Frontend Development (Designer Workspace) on InviteU through end-to-end integration and final report completion gave me a complete view of shipping digital products.",
    adviceForNextStudents: [
      "Write daily progress notes and mentor takeaways from week one so every project decision stays easy to trace.",
      "Say yes to cross-functional tasks across design, code, testing, and marketing to see how agency teams ship together.",
      "Stay open to simplifying features; practical scope adjustments often help a project finish cleanly on time.",
      "Share technical or hardware blockers early so mentors can step in with timely guidance.",
    ],
  },
};
