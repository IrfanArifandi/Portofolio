import React, { useState } from 'react';
import {
  Code2,
  Database,
  ExternalLink,
  Layers,
  Mail,
  MapPin,
  Menu,
  Send,
  Terminal,
  X,
  Briefcase,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import AetherFlowHero from '@/components/ui/aether-flow-hero';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CinematicFooter } from '@/components/ui/motion-footer';

// Monochrome SVG icons
const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:irfanarifandi18@gmail.com?subject=${subject}&body=${body}`;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  const navLinks = [
    { label: 'Tentang', href: '#about' },
    { label: 'Keahlian', href: '#skills' },
    { label: 'Project', href: '#projects' },
    { label: 'Pengalaman', href: '#experience' },
    { label: 'Kontak', href: '#contact' },
  ];

  const skillCategories = [
    {
      name: 'Frontend Development',
      icon: <Code2 className="w-4 h-4 text-zinc-300" />,
      summary: 'Arsitektur komponen modular, animasi interaktif, dan optimasi antarmuka modern.',
      items: ['React 19', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'PHP'],
    },
    {
      name: 'Backend & Database',
      icon: <Database className="w-4 h-4 text-zinc-300" />,
      summary: 'Layanan API terstruktur, pemrosesan data JSON, dan manajemen database relasional.',
      items: ['Node.js', 'RESTful API', 'JSON', 'MySql'],
    },
    {
      name: 'DevOps & Tooling',
      icon: <Terminal className="w-4 h-4 text-zinc-300" />,
      summary: 'Version control, manajemen paket dependensi, automasi build, dan pengujian API.',
      items: ['Git & GitHub', 'npm', 'Vite', 'Postman', 'Vercel'],
    },
    {
      name: 'System Design & Quality',
      icon: <Layers className="w-4 h-4 text-zinc-300" />,
      summary: 'Prinsip clean code, desain berbasis komponen terstandarisasi, dan aksesibilitas responsif.',
      items: ['Clean Code', 'Responsive Design', 'Design Systems', 'Component Architecture'],
    },
  ];

  const projects = [
    {
      title: 'MonoFrame — Web Photobooth 3D & Editor Kolase',
      description:
        'Aplikasi web photobooth berbasis browser dengan hero terowongan 3D WebGL (React Three Fiber & Three.js), 6 template kolase rasio 9:16, 5 warna bingkai & 3 filter analog real-time, efek subjek pop-out on-device menggunakan MediaPipe Selfie Segmenter, ekspor PNG 1080×1920 via Canvas API, serta galeri lokal berbasis IndexedDB.',
      tags: ['React 19', 'TypeScript', 'Three.js', 'MediaPipe', 'Vite', 'Vercel'],
      image: 'https://raw.githubusercontent.com/IrfanArifandi/Photobooth-MonoFrame/main/docs/screenshots/desktop-hero.png',
      demoUrl: 'https://mono-frame-photobooth.vercel.app/',
      githubUrl: 'https://github.com/IrfanArifandi/Photobooth-MonoFrame',
    },
    {
      title: 'Pesan.in — Sistem Pemesanan & Antrean Berbasis QR Code',
      description:
        'Aplikasi web pemesanan mandiri UMKM berbasis QR Code multi-usaha (coffee shop, restoran, dan cafe) dengan sinkronisasi real-time antar tab melalui BroadcastChannel, mencakup menu pelanggan & pembayaran interaktif, portal kasir, layar dapur/barista (KDS), layar antrean TV, serta dashboard admin dan generator QR Code meja.',
      tags: ['React 19', 'Vite', 'Tailwind CSS', 'BroadcastChannel', 'QR Code', 'Vercel'],
      image: 'https://raw.githubusercontent.com/IrfanArifandi/Pesan.in-Sistem-Pemesanan-Antrean-Berbasis-QR-Code-/main/docs/screenshots/venue-selector.png',
      demoUrl: 'https://pesanin-app.vercel.app/',
      githubUrl: 'https://github.com/IrfanArifandi/Pesan.in-Sistem-Pemesanan-Antrean-Berbasis-QR-Code-',
    },
    {
      title: 'Kova — Dashboard Analitik Keuangan & Manajemen Langganan',
      description:
        'Aplikasi web dasbor interaktif untuk mencatat arus kas harian, melacak jadwal jatuh tempo langganan rutin, memantau progres batas anggaran per kategori dengan visualisasi Recharts, serta ekspor/impor cadangan data berbasis localStorage.',
      tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Vite', 'Vercel'],
      image: 'https://github.com/user-attachments/assets/c492cf31-f801-4201-bd9f-7bb1e7410aee',
      demoUrl: 'https://dashboard-analitik-keuangan-kova.vercel.app/',
      githubUrl: 'https://github.com/IrfanArifandi/Dashboard-Analitik-Keuangan-Manajemen-Langganan-Kova',
    },
    {
      title: 'VibeWare — E-Commerce Fashion Storefront',
      description:
        'Platform e-commerce fashion modern untuk koleksi sepatu, baju, kaos, hingga jaket pilihan dengan fitur pencarian & filter kategori, detail produk, wishlist, serta keranjang belanja yang responsif.',
      tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
      image: 'https://github.com/user-attachments/assets/538f0e19-cf25-44b8-b38e-9ed11fb2336b',
      demoUrl: 'https://vibe-ware-shop.vercel.app/',
      githubUrl: 'https://github.com/IrfanArifandi/Web-Shop',
    },
    {
      title: 'Sistem Informasi & Manajemen Data Kelurahan/Kecamatan',
      description:
        'Aplikasi web informasi publik dan dashboard admin untuk mengelola data wilayah kelurahan/kecamatan (CRUD), tautan Google Maps berkoordinat, pencarian cepat, pagination, serta manajemen akun admin berbasis localStorage.',
      tags: ['HTML5', 'Tailwind CSS', 'JavaScript', 'localStorage', 'Vercel'],
      image: 'https://github.com/user-attachments/assets/90682a60-1375-4f62-86f5-441dbaf75f50',
      demoUrl: 'https://tugas-web-magang-one.vercel.app/',
      githubUrl: 'https://github.com/IrfanArifandi/Tugas-web-magang',
    },
  ];

  const experiences = [
    {
      role: 'Peserta Magang (Web Development & Pemetaan Digital)',
      company: 'Dinas Komunikasi dan Informatika (Diskominfo) Kota Semarang',
      location: 'Semarang, Indonesia',
      period: '3 Maret 2025 — 3 April 2025',
      points: [
        'Pelaksanaan kegiatan pemetaan dan dokumentasi digital yang mencakup seluruh kelurahan di wilayah Kota Semarang. Proses ini melibatkan ekstraksi data lokasi presisi (koordinat bujur dan lintang) melalui layanan Google Maps, yang selanjutnya dikompilasi dan distrukturkan secara rapi menggunakan aplikasi spreadsheet.',
        'Bekerja sama dalam kelompok untuk merancang dan mengimplementasikan aplikasi web pencarian data kelurahan. Kegiatan ini mencakup kolaborasi tim dalam pengolahan basis data, perancangan antarmuka, hingga integrasi fitur Google Maps guna menyajikan alamat dan lokasi presisi secara instan.',
      ],
    },
    {
      role: 'Self Project (Web Development)',
      company: 'E-Commerce - Vibe Ware',
      location: 'Semarang, Indonesia',
      period: '2026 — 2026',
      description: 'Membuat platform e-commerce fashion modern yang menghadirkan koleksi lengkap mulai dari sepatu, baju, kaos, hingga jaket pilihan. Dirancang untuk memudahkan pengguna menemukan outfit harian yang stylish, nyaman, dan sesuai karakter dalam satu tempat dengan pengalaman belanja yang cepat dan responsif.',
    },
    {
      role: 'Self Project (Web Development)',
      company: 'Financial Tracker - Kova',
      location: 'Semarang, Indonesia',
      period: '2026 — 2026',
      description:
        'Merancang dan mengembangkan aplikasi web dasbor analitik keuangan serta manajemen langganan rutin (Kova) menggunakan React 19, TypeScript, Tailwind CSS v4, dan Recharts. Dilengkapi fitur ringkasan metrik arus kas, manajemen transaksi dengan validasi React Hook Form + Zod, tracker jadwal jatuh tempo langganan otomatis, visualisasi grafik tren & batas anggaran bulanan, ekspor/impor JSON & CSV, serta dukungan tema terang/gelap dan dwibahasa (ID/EN) berbasis localStorage.',
    },
    {
      role: 'Self Project (Web Development)',
      company: 'QR Ordering & Queue System - Pesan.in',
      location: 'Semarang, Indonesia',
      period: '2026 — 2026',
      description:
        'Merancang dan mengembangkan aplikasi web pemesanan mandiri serta manajemen antrean UMKM berbasis QR Code (Pesan.in) menggunakan React 19, Vite 6, Tailwind CSS v4, dan library qrcode. Mendukung mode multi-usaha (coffee shop, restoran, dan cafe) dengan sinkronisasi real-time via BroadcastChannel & localStorage, alur pelanggan (kustomisasi varian, pembayaran QRIS/E-Wallet/Kasir, poin loyalitas), portal kasir & cetak struk, layar dapur/barista (KDS) dengan FIFO dan SLA timer, layar antrean TV, serta dashboard admin berbasis peran lengkap dengan generator QR Code meja.',
    },
    {
      role: 'Self Project (Web Development)',
      company: 'Web Photobooth 3D - MonoFrame',
      location: 'Semarang, Indonesia',
      period: '2026 — 2026',
      description:
        'Merancang dan mengembangkan aplikasi web photobooth modern (MonoFrame) menggunakan React 19, TypeScript, Vite 7, Three.js / React Three Fiber, dan GSAP ScrollTrigger. Menghadirkan pengalaman terowongan 3D WebGL interaktif, 6 template kolase 9:16 dengan 5 warna bingkai dan 3 filter analog real-time, segmentasi subjek on-device untuk efek pop-out melalui MediaPipe Selfie Segmenter (WASM + TFLite lokal tanpa upload server), pengambilan kamera getUserMedia dengan timer & countdown, ekspor PNG 1080×1920 berbasis HTML5 Canvas API, serta galeri lokal IndexedDB.',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* Main Content Body with relative z-10 for curtain reveal */}
      <div className="relative z-10 bg-black border-b border-zinc-900 shadow-2xl">
        {/* Navigation Bar */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/85 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 text-white hover:text-zinc-300 transition-colors">
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 font-semibold tracking-wider">
              MIA
            </span>
            <span className="font-medium text-sm tracking-tight text-white">
              Muchamad Maulana Irfan Arifandi
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="#contact">
              <Button variant="default" size="sm">
                Hubungi Saya
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-zinc-300 hover:text-white hover:bg-zinc-900 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-zinc-800 bg-zinc-950 px-4 pt-2 pb-6 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-mono uppercase text-zinc-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="default" className="w-full">
                  Hubungi Saya
                </Button>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Hero Section using integrated AetherFlowHero */}
      <section className="relative">
        <AetherFlowHero
          badgeText="Front End & Web Developer"
          title="Irfan Arifandi"
          description="A dedicated Front End & Web Developer committed to creating modern, responsive, and interactive web interfaces with optimal performance and an outstanding user experience."
          ctaText="Jelajahi Portofolio"
          ctaHref="#about"
        />
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t border-zinc-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 sm:w-72 aspect-[3/4] rounded-lg overflow-hidden border border-zinc-800 bg-zinc-900 shadow-xl">
              <img
                src="/profile.jpg"
                alt="Muchamad Maulana Irfan Arifandi"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Badge variant="default">About Me</Badge>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white text-balance">
              Front-End Developer & Web Designer
            </h2>
            <div className="space-y-4 max-w-xl text-zinc-300 text-sm sm:text-base leading-relaxed text-pretty">
              <p>
                Halo! I'm <span className="text-white font-medium">Irfan Arifandi</span>, a Fresh Graduate and passionate Front-End & Web Developer focused on building intuitive, fast, and responsive web interfaces across the modern ecosystem (TypeScript, React 19, Tailwind CSS, Vite).
              </p>
              <p className="text-zinc-400">
                Sebagai fresh graduate dengan fondasi rekayasa perangkat lunak yang kokoh, saya berfokus pada perancangan antarmuka modular dengan shadcn/ui, kode yang bersih dan terstruktur, serta memiliki antusiasme tinggi untuk terus belajar dan berkolaborasi dalam tim.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 max-w-lg">
              <div className="p-3.5 rounded-md border border-zinc-800 bg-zinc-950">
                <div className="text-xl font-bold text-white font-mono">Fresh Grad</div>
                <div className="text-xs text-zinc-400 mt-1">Pengalaman Magang & Project</div>
              </div>
              <div className="p-3.5 rounded-md border border-zinc-800 bg-zinc-950">
                <div className="text-xl font-bold text-white font-mono">5+</div>
                <div className="text-xs text-zinc-400 mt-1">Project Selesai</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section - Refactored without repetitive stacked icon tiles */}
      <section id="skills" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t border-zinc-900">
        <div className="mb-14 space-y-3">
          <Badge variant="default">Tech Stack</Badge>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white text-balance">
            Keahlian & Spesialisasi Teknis
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl text-pretty">
            Toolkit dan teknologi yang saya manfaatkan untuk membangun sistem web yang andal dan terukur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, index) => (
            <div
              key={index}
              className="p-6 rounded-lg border border-zinc-800 bg-zinc-950 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-2">
                {cat.icon}
                <h3 className="text-base font-semibold text-white tracking-tight">
                  {cat.name}
                </h3>
              </div>
              <p className="text-xs text-zinc-400 mb-4 text-pretty">
                {cat.summary}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-xs font-mono rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t border-zinc-900">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div className="space-y-3">
            <Badge variant="default">Portofolio</Badge>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white text-balance">
              Proyek Pilihan
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base max-w-xl text-pretty">
              Koleksi proyek program magang dan aplikasi web yang dibangun dengan fokus pada fungsionalitas, performa, serta pengalaman pengguna.
            </p>
          </div>
          <a
            href="https://github.com/IrfanArifandi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
          >
            Lihat GitHub <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <Card key={idx} className="overflow-hidden border border-zinc-800 bg-zinc-950 hover:border-zinc-700 transition-colors">
              <div className="relative aspect-video overflow-hidden bg-zinc-900 border-b border-zinc-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500 opacity-90 hover:opacity-100"
                />
              </div>
              <CardHeader className="space-y-2">
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 text-xs font-mono rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" /> Source
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t border-zinc-900">
        <div className="mb-14 space-y-3">
          <Badge variant="default">Pengalaman</Badge>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white text-balance">
            Pengalaman & Aktivitas
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl text-pretty">
            Riwayat magang industri, proyek studi independen, dan kontribusi akademik di bidang pengembangan web.
          </p>
        </div>

        <div className="space-y-6 max-w-3xl">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg border border-zinc-800 bg-zinc-950 hover:border-zinc-700 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                <h3 className="text-base font-semibold text-white tracking-tight">
                  {exp.role}
                </h3>
                <span className="text-xs font-mono text-zinc-400">
                  {exp.period}
                </span>
              </div>
              <div className="text-sm font-medium text-zinc-300 mb-3 flex flex-wrap items-center justify-between gap-2">
                <span>{exp.company}</span>
                {exp.location && (
                  <span className="text-xs font-mono text-zinc-500">{exp.location}</span>
                )}
              </div>
              {exp.points ? (
                <ul className="space-y-2.5 mt-3">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx} className="text-sm text-zinc-400 leading-relaxed flex items-start gap-2.5">
                      <span className="text-zinc-600 mt-1 select-none text-xs">◆</span>
                      <span className="text-pretty">{pt}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-zinc-400 leading-relaxed text-pretty">
                  {exp.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t border-zinc-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <Badge variant="default">Kontak</Badge>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white text-balance">
              Contact & Colab
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed text-pretty max-w-md">
              Terbuka untuk diskusi project rekayasa perangkat lunak, peluang kerja, atau inisiatif kolaboratif.
            </p>

            <div className="space-y-4 pt-2">
              <a
                href="mailto:irfanarifandi18@gmail.com"
                className="flex items-center gap-3 text-zinc-300 group w-fit"
              >
                <div className="p-2.5 rounded border border-zinc-800 bg-zinc-900 text-white group-hover:border-zinc-600 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400 uppercase font-mono tracking-wider">Email</div>
                  <div className="text-sm font-medium text-white group-hover:text-zinc-300 transition-colors">
                    irfanarifandi18@gmail.com
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3 text-zinc-300">
                <div className="p-2.5 rounded border border-zinc-800 bg-zinc-900 text-white">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400 uppercase font-mono tracking-wider">Lokasi</div>
                  <div className="text-sm font-medium text-white">Indonesia</div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-zinc-300">
                <div className="p-2.5 rounded border border-zinc-800 bg-zinc-900 text-white">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400 uppercase font-mono tracking-wider">Status</div>
                  <div className="text-sm font-medium text-white flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Ready for Project & Job Opportunity
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 flex items-center gap-3">
              <a
                href="https://github.com/IrfanArifandi"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/irfanarifandi__"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:irfanarifandi18@gmail.com"
                className="p-2.5 rounded border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="border border-zinc-800 bg-zinc-950">
              <CardHeader>
                <CardTitle>Kirimkan Pesan</CardTitle>
                <CardDescription>
                  Isi formulir berikut untuk mengirim pertanyaan atau penawaran kerja sama.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {formSubmitted ? (
                  <div className="py-10 text-center space-y-2">
                    <CheckCircle2 className="w-10 h-10 text-white mx-auto" />
                    <h3 className="text-base font-semibold text-white">Pesan Terkirim</h3>
                    <p className="text-sm text-zinc-400 text-pretty">
                      Terima kasih atas pesan Anda. Saya akan segera merespons secepat mungkin.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono uppercase text-zinc-300">Nama</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Nama Anda"
                          className="w-full px-3 py-2 rounded bg-zinc-900 border border-zinc-800 text-sm text-white placeholder:text-zinc-400 focus:outline-none focus:border-zinc-600 transition-colors"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono uppercase text-zinc-300">Email</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="email@example.com"
                          className="w-full px-3 py-2 rounded bg-zinc-900 border border-zinc-800 text-sm text-white placeholder:text-zinc-400 focus:outline-none focus:border-zinc-600 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase text-zinc-300">Subjek</label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Peluang Proyek / Kolaborasi"
                        className="w-full px-3 py-2 rounded bg-zinc-900 border border-zinc-800 text-sm text-white placeholder:text-zinc-400 focus:outline-none focus:border-zinc-600 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase text-zinc-300">Pesan</label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tuliskan pesan atau detail rencana proyek Anda di sini..."
                        className="w-full px-3 py-2 rounded bg-zinc-900 border border-zinc-800 text-sm text-white placeholder:text-zinc-400 focus:outline-none focus:border-zinc-600 transition-colors resize-none"
                      />
                    </div>

                    <Button type="submit" variant="default" className="w-full">
                      <Send className="w-3.5 h-3.5 mr-1.5" /> Kirim Pesan
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      </div>

      {/* Cinematic Motion Footer */}
      <CinematicFooter
        giantText="IRFAN"
        heading="Let's Build Something Togehter"
        marqueeItems={[
          'Front End Developer',
          'TypeScript',
          'React 19',
          'Tailwind CSS v4',
          'Vite',
          'GSAP & Framer Motion',
          'Clean Code',
        ]}
        copyright="© 2026 Irfan Arifandi. All rights reserved."
        author="Irfan Arifandi"
      />
    </div>
  );
}
