import { createContext, useContext, useState, useEffect } from "react";
import { useTheme } from "./ThemeContext";

const translations = {
  id: {
    navbar: {
      about: "Tentang",
      skills: "Keahlian",
      projects: "Proyek",
      contact: "Kontak",
      themeSwitch: "Ubah Mode Gelap/Terang",
      mobileMenu: "Menu Navigasi",
      aboutMobile: "Tentang Saya",
      skillsMobile: "Keahlian & Tech Stack",
      projectsMobile: "Proyek Unggulan",
      contactMobile: "Hubungi Saya",
    },
    hero: {
      statusBadge: "Open to Work & Collaboration",
      greeting: "Halo, saya Giga F. Ananta",
      title1: "Junior Fullstack",
      title2: "Web Developer.",
      roles: [
        "Junior Fullstack Developer",
        "Vue.js & Express.js Developer",
        "Frontend & Backend Enthusiast",
      ],
      description:
        "Passionate Fullstack Web Developer yang berpengalaman dalam membangun aplikasi web yang responsif, interaktif, dan user-friendly menggunakan Vue.js, Express.js, JavaScript, dan Tailwind CSS dari nol hingga tahap produksi.",
      btnProjects: "Lihat Proyek Unggulan",
      btnDiscuss: "Hubungi Saya",
      copyLinkToast: "Tautan portofolio disalin ke clipboard!",
      terminal: {
        title: "giga@miles-cluster:~",
        online: "ONLINE",
        commandWhoami: "whoami --profile",
        nameLabel: "Nama:",
        nameValue: "Giga F. Ananta",
        focusLabel: "Fokus:",
        focusValue: "Junior Fullstack Developer (Vue.js & Express.js)",
        locationLabel: "Lokasi:",
        locationValue: "Jakarta, Indonesia",
        commandPm2: "pm2 status active-projects",
        service1Name: "miles-lms-core",
        service1Status: "● online (production)",
        service2Name: "bla-library-api",
        service2Status: "● online (active)",
        service3Name: "abs-cashier-fe",
        service3Status: "● online (completed)",
        stackInfo: "Stack: Vue.js • Express.js • Laravel • MySQL • PostgreSQL",
        ready: "Ready_",
      },
    },
    about: {
      tag: "01. Tentang Saya",
      heading: "Membangun Solusi Web Responsif & Berdampak Nyata",
      stats: [
        { target: 3, suffix: "+", label: "Proyek Sistem Selesai" },
        { target: 6, suffix: " Bln", label: "Pengalaman Magang Industri" },
        { target: 100, suffix: "%", label: "Komitmen & Ketelitian Kode" },
        { target: 12, suffix: "+", label: "Keahlian & Tools Dikuasai" },
      ],
      summaryTitle: "Ringkasan Profil",
      summaryP1:
        "Passionate Fullstack Web Developer dengan pengalaman langsung dalam membangun aplikasi web yang responsif dan user-friendly menggunakan Vue.js, Express.js, JavaScript, dan Tailwind CSS.",
      summaryP2:
        "Berpengalaman melalui proyek akademik, program magang industri di PT. Budi Lim Architect, serta pengembangan sistem produksi MILES LMS di SMK Metland. Selalu antusias mempelajari teknologi baru, meningkatkan keterampilan teknis, dan berkontribusi menciptakan solusi digital yang andal dan berdampak nyata.",
      badges: ["Vue.js & Express.js", "Responsive UI", "RESTful API", "Clean Code"],
      
      // Experience section
      experienceTitle: "Pengalaman Kerja & Proyek",
      experience: [
        {
          role: "Junior Fullstack Developer - MILES",
          period: "2025 — Sekarang",
          company: "Metland Vocational High School (Current Company)",
          badge: "Full-Time / Production",
          description:
            "Mengembangkan dan memelihara Learning Management System (LMS) untuk mendukung kegiatan pembelajaran daring. Membangun fitur frontend dan backend menggunakan Vue.js dan Express.js, menerapkan autentikasi pengguna, manajemen kursus, dan mengoptimalkan performa sistem melalui pengembangan kolaboratif.",
          bullets: [
            "Membangun fitur frontend interaktif dan antarmuka responsif menggunakan Vue.js dan Tailwind CSS.",
            "Mengembangkan backend REST API dengan Express.js untuk autentikasi user dan pengelolaan materi kursus.",
            "Mengoptimalkan performa kueri database dan alur kerja sistem melalui kolaborasi tim.",
          ],
        },
        {
          role: "Junior Fullstack Developer - BLA Library",
          period: "6 Bulan",
          company: "PT. Budi Lim Architect (Internship)",
          badge: "Magang Industri",
          description:
            "Berkontribusi dalam pengembangan sistem perpustakaan dan manajemen inventaris selama 6 bulan masa magang. Membangun fitur frontend dengan Vue.js dan mengembangkan API backend menggunakan PHP Laravel, serta berkolaborasi dengan tim untuk meningkatkan pengelolaan data dan fungsionalitas aplikasi.",
          bullets: [
            "Membangun modul frontend katalog arsip dan inventaris menggunakan Vue.js.",
            "Merancang dan mengembangkan REST API backend menggunakan PHP Laravel dan database MySQL.",
            "Berkolaborasi dengan tim profesional untuk meningkatkan akurasi data sirkulasi dan efisiensi aplikasi.",
          ],
        },
        {
          role: "Junior Frontend Developer - ABS Cashier",
          period: "3 Bulan",
          company: "Metland Vocational High School (School Project)",
          badge: "Tugas Akhir SMK",
          description:
            "Mengembangkan frontend aplikasi kasir berbasis web sebagai tugas akhir sekolah menengah kejuruan. Mengimplementasikan antarmuka responsif dari desain Figma menggunakan Vue.js dan Tailwind CSS, berkolaborasi dengan anggota tim, serta memastikan pengalaman pengguna yang lancar dan ramah pengguna.",
          bullets: [
            "Mengubah rancangan desain UI/UX dari Figma menjadi kode antarmuka Vue.js pixel-perfect.",
            "Menerapkan styling utilitas Tailwind CSS untuk performa responsif di berbagai ukuran layar.",
            "Bekerja sama dalam tim untuk memastikan kemudahan alur transaksi kasir.",
          ],
        },
      ],

      // Education section
      educationTitle: "Pendidikan Formal",
      education: [
        {
          degree: "High School Diploma (SMK)",
          school: "Metland Vocational High School (SMK Metland)",
          period: "2022 — 2025",
          major: "Information Technology (Pengembangan Perangkat Lunak)",
          description:
            "Lulusan dari SMK Metland spesialisasi Teknologi Informasi, dengan pengalaman langsung dalam pengembangan web, pemrograman, dan proyek kolaboratif, membangun fondasi teknologi yang kuat.",
        },
      ],
    },
    skills: {
      tag: "02. Keahlian Teknis",
      heading: "Tech Stack & Kemampuan",
      filters: [
        { label: "Semua", value: "all" },
        { label: "Frontend", value: "frontend" },
        { label: "Backend & Database", value: "backend" },
        { label: "Tools & Framework", value: "tools" },
      ],
      items: [
        {
          name: "Vue.js",
          category: "frontend",
          level: "Utama",
          desc: "Framework progresif untuk membangun Single Page Application yang dinamis & reaktif",
        },
        {
          name: "React",
          category: "frontend",
          level: "Menengah",
          desc: "Library UI berbasis komponen untuk membangun antarmuka web modern dan interaktif",
        },
        {
          name: "Express.js",
          category: "backend",
          level: "Utama",
          desc: "Framework Node.js minimalis & fleksibel untuk pengembangan REST API",
        },
        {
          name: "JavaScript",
          category: "frontend",
          level: "Mahir",
          desc: "Bahasa inti pemrograman web modern ES6+, manipulasi DOM & pemrograman asinkron",
        },
        {
          name: "Tailwind CSS",
          category: "frontend",
          level: "Mahir",
          desc: "Utility-first CSS framework untuk pembuatan antarmuka modern, cepat & responsif",
        },
        {
          name: "Bootstrap",
          category: "frontend",
          level: "Mahir",
          desc: "Framework CSS berbasis grid sistem dan komponen siap pakai untuk desain web responsif",
        },
        {
          name: "PrimeVue",
          category: "frontend",
          level: "Menengah",
          desc: "Koleksi komponen UI enterprise kaya fitur untuk ekosistem Vue.js",
        },
        {
          name: "PostgreSQL",
          category: "backend",
          level: "Menengah",
          desc: "Sistem database relasional (RDBMS) tangguh untuk manajemen data terstruktur",
        },
        {
          name: "MySQL",
          category: "backend",
          level: "Mahir",
          desc: "Database relasional populer untuk query relasi, indexing, dan transaksi data",
        },
        {
          name: "REST API & JWT",
          category: "backend",
          level: "Mahir",
          desc: "Perancangan endpoint API stateless dan proteksi keamanan autentikasi JSON Web Token",
        },
        {
          name: "PHP Laravel",
          category: "backend",
          level: "Menengah",
          desc: "Framework PHP elegan untuk pengembangan API backend dan manipulasi database",
        },
        {
          name: "HTML5 & CSS3",
          category: "frontend",
          level: "Mahir",
          desc: "Fondasi semantik web modern, layouting Flexbox/Grid, dan animasi CSS",
        },
        {
          name: "Responsive Web Design",
          category: "frontend",
          level: "Mahir",
          desc: "Desain antarmuka adaptif optimal di perangkat mobile, tablet, dan desktop",
        },
        {
          name: "Vite",
          category: "tools",
          level: "Mahir",
          desc: "Build tool modern dengan Hot Module Replacement (HMR) super cepat",
        },
        {
          name: "Axios",
          category: "tools",
          level: "Mahir",
          desc: "Promise-based HTTP client untuk komunikasi data antara frontend dan backend",
        },
        {
          name: "Git & GitHub",
          category: "tools",
          level: "Mahir",
          desc: "Version control system untuk manajemen kode repositori dan kolaborasi tim",
        },
        {
          name: "Tauri",
          category: "tools",
          level: "Menengah",
          desc: "Toolkit untuk membuat aplikasi desktop biner kecil menggunakan web frontend",
        },
      ],
    },
    projects: {
      tag: "03. Portofolio Karya",
      heading: "Proyek & Pengalaman Unggulan",
      searchPlaceholder: "Cari proyek atau teknologi...",
      filters: [
        { label: "Semua Proyek", value: "all" },
        { label: "Full-Stack Web", value: "Full-Stack Web" },
        { label: "Frontend Web", value: "Frontend Web" },
      ],
      cardDetail: "Detail Studi Kasus",
      emptyTitle: "Proyek tidak ditemukan",
      emptyDesc: "Coba gunakan kata kunci lain atau atur ulang filter kategori.",
      modal: {
        architectureTitle: "Arsitektur & Peran",
        challengesTitle: "Tantangan Teknis & Solusi",
        featuresTitle: "Fitur Utama & Hasil",
        liveDemo: "Lihat Web / Demo",
        sourceCode: "Kode Repositori",
      },
      items: [
        {
          id: "miles-lms",
          title: "MILES - Learning Management System",
          category: "Full-Stack Web",
          year: "2025",
          summary:
            "Platform Learning Management System (LMS) berskala produksi untuk mendukung kegiatan pembelajaran daring di SMK Metland. Mengembangkan fitur frontend dengan Vue.js dan backend dengan Express.js.",
          architecture:
            "Arsitektur client-server memisahkan frontend SPA Vue.js dengan backend REST API Express.js. Menggunakan JWT untuk otentikasi role-based (guru, siswa, admin) serta koneksi database PostgreSQL untuk manajemen materi dan tugas secara terstruktur.",
          challenges:
            "Mengelola hak akses multi-role dan memastikan sinkronisasi data materi pelajaran secara efisien. Dipecahkan dengan middleware otentikasi JWT dan indexing query database yang optimal.",
          features: [
            "Autentikasi akun pengguna berbasis JWT aman",
            "Manajemen kursus, kurikulum, dan materi pembelajaran online",
            "Sistem submission tugas siswa dan pelacakan progres belajar",
            "Antarmuka responsif dan modern dengan Vue.js dan Tailwind CSS",
          ],
        },
        {
          id: "bla-library",
          title: "BLA Library & Inventory Management",
          category: "Full-Stack Web",
          year: "2024",
          summary:
            "Sistem manajemen perpustakaan dan inventaris untuk PT. Budi Lim Architect selama masa magang 6 bulan. Dibangun dengan Vue.js di sisi frontend dan API PHP Laravel di sisi backend.",
          architecture:
            "Arsitektur REST API dengan backend PHP Laravel dan database relasional MySQL, dihubungkan dengan frontend SPA reaktif menggunakan Vue.js dan Tailwind CSS.",
          challenges:
            "Mengintegrasikan pelacakan inventaris aset arsitektur bersama katalog buku dan dokumen referensi desain. Diselesaikan dengan pemodelan skema database relasional yang rapi dan endpoint API yang modular.",
          features: [
            "Katalogisasi buku dan arsip dokumen referensi arsitektur",
            "Pencatatan peminjaman, pengembalian, dan riwayat sirkulasi",
            "Manajemen inventaris aset kantor dan pelacakan status barang",
            "Dashboard analitik ketersediaan koleksi dan inventaris",
          ],
        },
        {
          id: "abs-cashier",
          title: "ABS Cashier - Point of Sale (POS) Web App",
          category: "Frontend Web",
          year: "2024",
          summary:
            "Aplikasi kasir (POS) berbasis web sebagai tugas akhir kejuruan di SMK Metland. Mengimplementasikan desain Figma ke antarmuka responsif Vue.js dan Tailwind CSS.",
          architecture:
            "Frontend Single Page Application (SPA) berbasis Vue.js dengan desain pixel-perfect dari Figma, didukung state management lokal untuk keranjang belanja dan kalkulasi total transaksi kasir secara instan.",
          challenges:
            "Menjamin kemudahan penggunaan kasir dengan kecepatan input produk dan alur pembayaran tanpa hambatan di berbagai resolusi layar. Dipecahkan melalui antarmuka responsif Tailwind CSS dan validasi transaksi instan.",
          features: [
            "Implementasi pixel-perfect dari rancangan UI/UX Figma",
            "Manajemen keranjang belanja dan kalkulasi total otomatis",
            "Alur kasir yang cepat, mudah dipahami dan user-friendly",
            "Tampilan responsif untuk layar kasir tablet maupun desktop",
          ],
        },
      ],
    },
    contact: {
      tag: "04. Kontak & Kolaborasi",
      heading: "Mari Berkolaborasi Bersama",
      description:
        "Tertarik untuk mendiskusikan peluang kerja, proyek pengembangan web, atau kerja sama profesional? Silakan hubungi saya melalui detail kontak di bawah ini.",
      phoneLabel: "Nomor Telepon / WhatsApp",
      phoneValue: "+62-858-9117-8649",
      emailLabel: "Email Langsung",
      emailValue: "anantagiga2215@gmail.com",
      locationLabel: "Lokasi",
      locationValue: "Jakarta, Indonesia",
      websiteLabel: "Website Portofolio",
      websiteValue: "gigaananta.netlify.app",
      githubLabel: "Profil GitHub",
      githubValue: "github.com/Xxenon22",
      form: {
        nameLabel: "Nama Lengkap",
        namePlaceholder: "Contoh: Budi Santoso",
        emailLabel: "Alamat Email",
        emailPlaceholder: "budi@perusahaan.com",
        subjectLabel: "Kebutuhan / Subjek Pesan",
        subjects: [
          "Peluang Kerja (Full-Time / Contract)",
          "Proyek Web Fullstack (Vue.js & Express.js)",
          "Pengembangan Frontend Web",
          "Diskusi & Kolaborasi Lainnya",
        ],
        messageLabel: "Detail Pesan",
        messagePlaceholder:
          "Tuliskan pesan, penawaran kerja sama, atau detail proyek Anda...",
        submitBtn: "Kirim Pesan Sekarang",
        submittingBtn: "Mengirim Pesan...",
      },
      errors: {
        name: "Nama minimal terdiri dari 3 karakter.",
        email: "Masukkan format alamat email yang valid.",
        message: "Pesan terlalu singkat (minimal 15 karakter).",
      },
      toastError: "Mohon periksa kembali isian formulir yang ditandai merah.",
      toastSuccess: "Pesan berhasil terkirim! Saya akan segera menghubungi Anda.",
      toastSendFailed: "Gagal mengirim pesan. Periksa koneksi Anda atau hubungi langsung via email/WhatsApp.",
      toastActivationNeeded: "Email aktivasi dikirim ke anantagiga2215@gmail.com! Cek Inbox/Spam & klik 'Activate Form'.",
      activationBannerTitle: "Aktivasi Email Diperlukan (Sekali Saja)",
      activationBannerDesc: "FormSubmit baru saja mengirim link aktivasi ke anantagiga2215@gmail.com. Silakan buka Inbox/Spam Anda dan klik 'Activate Form' agar pesan berikutnya langsung masuk.",
      successBannerTitle: "Pesan Berhasil Terkirim!",
      errorBannerTitle: "Pengiriman Otomatis Gagal",
      mailtoFallbackBtn: "Kirim via Aplikasi Email",
    },
    footer: {
      copyright: "© 2026 Giga F. Ananta. Dibangun dengan presisi & kode bersih.",
      systemStatusLabel: "Status Sistem:",
      systemStatusValue: "● Siap untuk Kolaborasi & Kerja",
    },
    langNotification: "Bahasa diubah ke Bahasa Indonesia",
  },
  en: {
    navbar: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      themeSwitch: "Toggle Dark/Light Mode",
      mobileMenu: "Navigation Menu",
      aboutMobile: "About Me",
      skillsMobile: "Skills & Tech Stack",
      projectsMobile: "Featured Projects",
      contactMobile: "Contact Me",
    },
    hero: {
      statusBadge: "Open to Work & Collaboration",
      greeting: "Hello, I'm Giga F. Ananta",
      title1: "Junior Fullstack",
      title2: "Web Developer.",
      roles: [
        "Junior Fullstack Developer",
        "Vue.js & Express.js Developer",
        "Frontend & Backend Enthusiast",
      ],
      description:
        "Passionate Fullstack Web Developer with hands-on experience in building responsive and user-friendly web applications using Vue.js, Express.js, JavaScript, and Tailwind CSS. Experienced through academic projects, internships, and professional work.",
      btnProjects: "View Featured Projects",
      btnDiscuss: "Contact Me",
      copyLinkToast: "Portfolio link copied to clipboard!",
      terminal: {
        title: "giga@miles-cluster:~",
        online: "ONLINE",
        commandWhoami: "whoami --profile",
        nameLabel: "Name:",
        nameValue: "Giga F. Ananta",
        focusLabel: "Focus:",
        focusValue: "Junior Fullstack Developer (Vue.js & Express.js)",
        locationLabel: "Location:",
        locationValue: "Jakarta, Indonesia",
        commandPm2: "pm2 status active-projects",
        service1Name: "miles-lms-core",
        service1Status: "● online (production)",
        service2Name: "bla-library-api",
        service2Status: "● online (active)",
        service3Name: "abs-cashier-fe",
        service3Status: "● online (completed)",
        stackInfo: "Stack: Vue.js • Express.js • Laravel • MySQL • PostgreSQL",
        ready: "Ready_",
      },
    },
    about: {
      tag: "01. About Me",
      heading: "Building Responsive & Impactful Web Solutions",
      stats: [
        { target: 3, suffix: "+", label: "Completed Web Projects" },
        { target: 6, suffix: " Mos", label: "Industry Internship Experience" },
        { target: 100, suffix: "%", label: "Code Dedication & Attention" },
        { target: 12, suffix: "+", label: "Tech Stacks & Tools" },
      ],
      summaryTitle: "Professional Profile",
      summaryP1:
        "Passionate Fullstack Web Developer with hands-on experience in building responsive and user-friendly web applications using Vue.js, Express.js, JavaScript, and Tailwind CSS.",
      summaryP2:
        "Experienced through academic projects, internships at PT. Budi Lim Architect, and professional work on the MILES LMS platform. Always eager to learn new technologies, improve technical skills, and contribute to creating reliable and impactful digital solutions.",
      badges: ["Vue.js & Express.js", "Responsive UI", "RESTful API", "Clean Code"],
      
      // Experience section
      experienceTitle: "Work & Project Experience",
      experience: [
        {
          role: "Junior Fullstack Developer - MILES",
          period: "2025 — Present",
          company: "Metland Vocational High School (Current Company)",
          badge: "Full-Time / Production",
          description:
            "Developed and maintained a Learning Management System (LMS) to support online learning activities. Built both frontend and backend features using Vue.js and Express.js, implemented user authentication, course management, and improved system performance through collaborative development.",
          bullets: [
            "Built responsive, interactive frontend features using Vue.js and Tailwind CSS.",
            "Engineered secure Express.js REST APIs for user authentication and course management.",
            "Collaborated with the team to enhance database queries and application throughput.",
          ],
        },
        {
          role: "Junior Fullstack Developer - BLA Library",
          period: "6 Months",
          company: "PT. Budi Lim Architect (Internship)",
          badge: "Industrial Internship",
          description:
            "Contributed to the development of a library and inventory management system during a 6-month internship. Built frontend features with Vue.js and developed backend APIs using PHP Laravel, while collaborating with the team to improve data management and application functionality.",
          bullets: [
            "Constructed reactive Vue.js user interfaces for architectural archive cataloging.",
            "Developed PHP Laravel backend REST APIs with MySQL relational database integration.",
            "Collaborated with professional architects and engineers to ensure robust data tracking.",
          ],
        },
        {
          role: "Junior Frontend Developer - ABS Cashier",
          period: "3 Months",
          company: "Metland Vocational High School (School Project)",
          badge: "Vocational Final Project",
          description:
            "Developed the frontend of a web-based cashier application as the final project of vocational high school. Implemented responsive user interfaces from Figma designs using Vue.js and Tailwind.css, collaborated with team members, and ensured a smooth and user-friendly experience.",
          bullets: [
            "Translated Figma UI/UX designs into pixel-perfect, accessible Vue.js components.",
            "Leveraged utility-first Tailwind CSS for full responsiveness across device sizes.",
            "Ensured rapid and seamless checkout workflow through collaborative team testing.",
          ],
        },
      ],

      // Education section
      educationTitle: "Formal Education",
      education: [
        {
          degree: "High School Diploma",
          school: "Metland Vocational High School (SMK Metland)",
          period: "2022 — 2025",
          major: "Information Technology (Software Development)",
          description:
            "Graduated from SMK Metland School, specializing in Information Technology, with hands-on experience in web development, programming, and collaborative projects, building a strong foundation in technology.",
        },
      ],
    },
    skills: {
      tag: "02. Technical Skills",
      heading: "Tech Stack & Capabilities",
      filters: [
        { label: "All", value: "all" },
        { label: "Frontend", value: "frontend" },
        { label: "Backend & Database", value: "backend" },
        { label: "Tools & Framework", value: "tools" },
      ],
      items: [
        {
          name: "Vue.js",
          category: "frontend",
          level: "Primary",
          desc: "Progressive JavaScript framework for dynamic, reactive Single Page Applications",
        },
        {
          name: "React",
          category: "frontend",
          level: "Intermediate",
          desc: "Component-based UI library for building modern and interactive web interfaces",
        },
        {
          name: "Express.js",
          category: "backend",
          level: "Primary",
          desc: "Fast, unopinionated, minimalist web framework for Node.js RESTful APIs",
        },
        {
          name: "JavaScript",
          category: "frontend",
          level: "Proficient",
          desc: "Modern ES6+ syntax, asynchronous programming, and clean DOM manipulation",
        },
        {
          name: "Tailwind CSS",
          category: "frontend",
          level: "Proficient",
          desc: "Utility-first CSS framework for crafting rapid, modern responsive layouts",
        },
        {
          name: "Bootstrap",
          category: "frontend",
          level: "Proficient",
          desc: "Grid-based CSS framework with ready-to-use components for fast responsive design",
        },
        {
          name: "PrimeVue",
          category: "frontend",
          level: "Intermediate",
          desc: "Rich enterprise-ready UI component suite for the Vue.js ecosystem",
        },
        {
          name: "PostgreSQL",
          category: "backend",
          level: "Intermediate",
          desc: "Powerful open-source relational database system for structured data storage",
        },
        {
          name: "MySQL",
          category: "backend",
          level: "Proficient",
          desc: "Standard relational database for structured queries, indexing and data integrity",
        },
        {
          name: "REST API & JWT",
          category: "backend",
          level: "Proficient",
          desc: "Stateless architecture design and token-based JSON Web Token authentication",
        },
        {
          name: "PHP Laravel",
          category: "backend",
          level: "Intermediate",
          desc: "Elegant PHP framework for backend routing, ORM database handling, and API endpoints",
        },
        {
          name: "HTML5 & CSS3",
          category: "frontend",
          level: "Proficient",
          desc: "Semantic markup, modern CSS Grid/Flexbox layouts, and performant animations",
        },
        {
          name: "Responsive Web Design",
          category: "frontend",
          level: "Proficient",
          desc: "Mobile-first, cross-browser compatible layouts adaptable to all viewports",
        },
        {
          name: "Vite",
          category: "tools",
          level: "Proficient",
          desc: "Next-generation frontend tooling with lightning-fast Hot Module Replacement",
        },
        {
          name: "Axios",
          category: "tools",
          level: "Proficient",
          desc: "Promise-based HTTP client for seamless client-to-server data communication",
        },
        {
          name: "Git & GitHub",
          category: "tools",
          level: "Proficient",
          desc: "Distributed version control system for source code management and team collaboration",
        },
        {
          name: "Tauri",
          category: "tools",
          level: "Intermediate",
          desc: "Framework to build lightweight, fast desktop applications using web frontends",
        },
      ],
    },
    projects: {
      tag: "03. Featured Portfolio",
      heading: "Featured Projects & Experience",
      searchPlaceholder: "Search projects or technologies...",
      filters: [
        { label: "All Projects", value: "all" },
        { label: "Full-Stack Web", value: "Full-Stack Web" },
        { label: "Frontend Web", value: "Frontend Web" },
      ],
      cardDetail: "Case Study Details",
      emptyTitle: "No projects found",
      emptyDesc: "Try another search keyword or reset the category filter.",
      modal: {
        architectureTitle: "Architecture & Role",
        challengesTitle: "Technical Challenges & Solutions",
        featuresTitle: "Key Features & Outcomes",
        liveDemo: "View Web / Demo",
        sourceCode: "Repository Code",
      },
      items: [
        {
          id: "miles-lms",
          title: "MILES - Learning Management System",
          category: "Full-Stack Web",
          year: "2025",
          summary:
            "Production-grade Learning Management System (LMS) supporting online learning activities at Metland Vocational High School. Built both frontend features with Vue.js and backend APIs with Express.js.",
          architecture:
            "Client-server architecture decoupling the Vue.js SPA frontend from the Express.js REST API. JWT authentication powers role-based access (teachers, students, admins) and PostgreSQL stores course structures reliably.",
          challenges:
            "Managing multi-role permissions and ensuring low latency during concurrent exam submissions. Solved using robust JWT middleware and indexed relational queries.",
          features: [
            "Secure JWT token-based role authentication",
            "Online curriculum, course module, and lesson management",
            "Student assignment submission and real-time progress tracking",
            "Modern, responsive user interface styled with Tailwind CSS",
          ],
        },
        {
          id: "bla-library",
          title: "BLA Library & Inventory Management",
          category: "Full-Stack Web",
          year: "2024",
          summary:
            "Library and inventory management system developed during a 6-month internship at PT. Budi Lim Architect. Created with Vue.js on the frontend and PHP Laravel on the backend.",
          architecture:
            "REST API architecture using PHP Laravel backend with MySQL database, connected to a reactive Single Page Application frontend built with Vue.js and Tailwind CSS.",
          challenges:
            "Integrating architectural asset inventory alongside book collections and design reference documents. Resolved with clean relational schema modeling and modular API routes.",
          features: [
            "Architectural book cataloging and design reference document archives",
            "Circulation tracking for book borrowing, returns, and history logs",
            "Office asset inventory management and equipment status tracking",
            "Availability overview and inventory dashboard",
          ],
        },
        {
          id: "abs-cashier",
          title: "ABS Cashier - Point of Sale (POS) Web App",
          category: "Frontend Web",
          year: "2024",
          summary:
            "Web-based point of sale (POS) cashier application developed as the vocational final project at SMK Metland. Implemented Figma designs into a responsive Vue.js and Tailwind CSS interface.",
          architecture:
            "Vue.js Single Page Application (SPA) with pixel-perfect implementation of Figma designs, utilizing responsive Tailwind CSS and local state management for rapid cart calculations.",
          challenges:
            "Ensuring fast product lookup and effortless checkout flow across different viewport resolutions. Overcome with optimized component hierarchy and instantaneous validation.",
          features: [
            "Pixel-perfect implementation of Figma UI/UX mockups",
            "Shopping cart management with automated subtotal calculation",
            "Intuitive, fast, and user-friendly cashier checkout flow",
            "Responsive layouts optimized for tablet and desktop cashier screens",
          ],
        },
      ],
    },
    contact: {
      tag: "04. Contact & Collaboration",
      heading: "Let's Connect & Collaborate",
      description:
        "Interested in discussing job opportunities, web development projects, or professional collaboration? Please feel free to reach out through the contact details below.",
      phoneLabel: "Phone / WhatsApp",
      phoneValue: "+62-858-9117-8649",
      emailLabel: "Direct Email",
      emailValue: "anantagiga2215@gmail.com",
      locationLabel: "Location",
      locationValue: "Jakarta, Indonesia",
      websiteLabel: "Portfolio Website",
      websiteValue: "gigaananta.netlify.app",
      githubLabel: "GitHub Profile",
      githubValue: "github.com/Xxenon22",
      form: {
        nameLabel: "Full Name",
        namePlaceholder: "e.g. John Doe",
        emailLabel: "Email Address",
        emailPlaceholder: "john@company.com",
        subjectLabel: "Subject / Inquiry",
        subjects: [
          "Job Opportunity (Full-Time / Contract)",
          "Fullstack Web Project (Vue.js & Express.js)",
          "Frontend Web Development",
          "Other Collaboration Inquiry",
        ],
        messageLabel: "Message Details",
        messagePlaceholder:
          "Write your message, project details, or collaboration opportunity...",
        submitBtn: "Send Message Now",
        submittingBtn: "Sending Message...",
      },
      errors: {
        name: "Name must be at least 3 characters.",
        email: "Please enter a valid email address.",
        message: "Message is too short (min. 15 characters).",
      },
      toastError: "Please review the highlighted fields in red.",
      toastSuccess: "Message sent successfully! I will get back to you soon.",
      toastSendFailed: "Failed to send message. Please check your connection or contact directly via email/WhatsApp.",
      toastActivationNeeded: "Activation email sent to anantagiga2215@gmail.com! Check Inbox/Spam & click 'Activate Form'.",
      activationBannerTitle: "One-Time Email Activation Required",
      activationBannerDesc: "FormSubmit just sent an activation link to anantagiga2215@gmail.com. Please open your Inbox/Spam and click 'Activate Form' so future submissions arrive directly.",
      successBannerTitle: "Message Sent Successfully!",
      errorBannerTitle: "Automatic Delivery Failed",
      mailtoFallbackBtn: "Send via Email App",
    },
    footer: {
      copyright: "© 2026 Giga F. Ananta. Built with precision & clean code.",
      systemStatusLabel: "System Status:",
      systemStatusValue: "● Open to Work & Collaboration",
    },
    langNotification: "Language switched to English",
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const { showToast } = useTheme();

  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem("portfolio-lang") || "id";
  });

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("portfolio-lang", language);
  }, [language]);

  const setLanguage = (newLang, notify = true) => {
    if (newLang === language) return;
    setLanguageState(newLang);
    if (notify) {
      const msg = translations[newLang].langNotification;
      showToast(msg, "info");
    }
  };

  const toggleLanguage = () => {
    const nextLang = language === "id" ? "en" : "id";
    setLanguage(nextLang, true);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
