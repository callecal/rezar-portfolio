"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import ScrollReveal from "./components/ScrollReveal";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Github, Linkedin,
  Mail, MapPin, Download, Network, Camera, Cpu, Server,
  Terminal, ShieldCheck, ExternalLink, CheckCircle2, Router, FileText
} from "lucide-react";

type Language = "en" | "id";

const email = "rezarseptiann@gmail.com";
const github = "https://github.com/callecal";
const linkedin = "https://www.linkedin.com/in/rezar-septian-juhana";

const translations = {
  en: {
    nav: ["About", "Skills", "Experience", "Projects", "Credentials", "Contact"],
    contact: "Get in touch",
    availability: "OPEN TO PROFESSIONAL OPPORTUNITIES",
    kicker: "IT INFRASTRUCTURE / NETWORK ENGINEERING",
    heroTitleA: "Building reliable",
    heroTitleB: "technology",
    heroTitleC: "infrastructure.",
    heroDescription: "I'm Rezar Septian Juhana, an IT professional focused on network infrastructure, technical support, CCTV systems, and practical technology implementation.",
    explore: "Explore projects",
    download: "Download CV",
    location: "Bandung, Indonesia",
    scroll: "SCROLL TO EXPLORE",
    focus: "FOCUS AREAS",
    focusItems: ["NETWORK ENGINEERING", "IT INFRASTRUCTURE", "CCTV SYSTEMS", "LINUX & SYSTEM DEPLOYMENT"],
    aboutEyebrow: "01 / ABOUT ME",
    aboutTitle: "Professional overview",
    aboutNote: "Connecting operational needs with reliable, hands-on technology implementation.",
    aboutLead: "IT professional with 3+ years of experience across IT infrastructure, network operations, and technical support.",
    aboutP1: "Experienced in network topology planning, installation, configuration, and maintenance of Cisco and MikroTik devices, CCTV systems, and IT infrastructure troubleshooting.",
    aboutP2: "Hands-on experience with Linux and Raspberry Pi 4 Model B, including OS installation, network configuration, and service deployment for data and sensor-related project work.",
    aboutP3: "Brings field coordination and technical team leadership experience, with a practical approach to implementation, troubleshooting, and operational readiness.",
    currentRole: "CURRENT ROLE",
    educationLabel: "EDUCATION",
    workApproach: "WORK APPROACH",
    currentCompany: "PT Sukma Abadi Indonesia",
    educationValue: "Information Systems",
    educationPlace: "Institut Digital Ekonomi LPKIA Bandung",
    approachValue: "Analyze · Implement · Maintain",
    approachNote: "Technical execution & operational support",
    skillsEyebrow: "02 / TECHNICAL SKILLS",
    skillsTitle: "Technical capabilities",
    skillsNote: "Tools and competencies applied across professional work and hands-on projects.",
    experienceEyebrow: "03 / EXPERIENCE",
    experienceTitle: "Professional journey",
    experienceNote: "Roles and responsibilities across IT operations, infrastructure, and field delivery.",
    professionalExperience: "PROFESSIONAL EXPERIENCE",
    projectsEyebrow: "04 / SELECTED PROJECTS",
    projectsTitle: "Work & project highlights",
    projectsNote: "Selected implementations, lab work, and technical experience.",
    featured: "FEATURED PROJECT",
    hnmsTitle: "Home Network Management System",
    hnmsSubtitle: "A Raspberry Pi-based monitoring platform for a small home network and homelab environment.",
    hnmsDescription: "HNMS brings system resources, network connectivity, MikroTik telemetry, client activity, DNS filtering, NAS performance, SMB transfers, and disk health into one authenticated dashboard. The deployment combines live views with independent scheduled history collection and backup routines.",
    hnmsRoleTitle: "My hands-on contribution",
    hnmsRole: "Defined requirements, configured the physical network and services, deployed the application stack, integrated monitoring sources, troubleshot service and permission issues, and validated the running system. The project was developed with AI assistance; implementation and validation work were carried out hands-on.",
    hnmsStack: "TECH STACK",
    hnmsArchitecture: "SYSTEM ARCHITECTURE",
    hnmsTopology: "NETWORK TOPOLOGY",
    hnmsDashboard: "DASHBOARD PREVIEW",
    dashboardPreviewTitle: "Explore the HNMS interface",
    dashboardStaticLabel: "STATIC SCREENSHOTS",
    dashboardNote: "A gallery of captured interface screens from the HNMS deployment. This is a visual preview, not a public live connection.",
    certificateFileLink: "Download certificate",
    hnmsValidation: "VALIDATION SNAPSHOT",
    hnmsValidationNote: "Observed test results from the documented test run; these are not performance guarantees.",
    hnmsMetrics: [
      ["9", "dashboard modules"],
      ["65", "historical metrics"],
      ["30 days", "history retention"],
      ["12/12", "HTTP regression checks passed"]
    ],
    hnmsExtra: "A separate restore test recovered 3,176 records across 65 metric types, and the SQLite integrity check passed.",
    projectDisclaimer: "Project descriptions distinguish hands-on implementation, lab simulation, and field experience. Sensitive network identifiers and credentials are intentionally excluded.",
    credentialsEyebrow: "05 / CERTIFICATIONS",
    credentialsTitle: "Certifications & credentials",
    credentialsNote: "Professional training and credentials supporting my IT foundation.",
    credentialLink: "View credential",
    educationEyebrow: "06 / EDUCATION",
    educationTitle: "Education",
    ongoing: "IN PROGRESS",
    completed: "COMPLETED",
    notGraduated: "Currently enrolled — not yet graduated",
    contactEyebrow: "07 / GET IN TOUCH",
    contactTitleA: "Let's build something",
    contactTitleB: "reliable together.",
    contactDescription: "Open to professional opportunities, technical collaboration, and conversations about network and IT infrastructure.",
    sendEmail: "Send an email",
    footer: "Built with purpose.",
    backTop: "BACK TO TOP",
    viewArchitecture: "View architecture",
    viewTopology: "View topology",
    readCaseStudy: "Read technical case study"
  },
  id: {
    nav: ["Tentang", "Keahlian", "Pengalaman", "Proyek", "Sertifikasi", "Kontak"],
    contact: "Hubungi saya",
    availability: "TERBUKA UNTUK PELUANG PROFESIONAL",
    kicker: "IT INFRASTRUCTURE / NETWORK ENGINEERING",
    heroTitleA: "Membangun infrastruktur",
    heroTitleB: "teknologi",
    heroTitleC: "yang andal.",
    heroDescription: "Saya Rezar Septian Juhana, profesional IT yang berfokus pada infrastruktur jaringan, technical support, sistem CCTV, dan implementasi teknologi secara langsung.",
    explore: "Jelajahi proyek",
    download: "Unduh CV",
    location: "Bandung, Indonesia",
    scroll: "GULIR UNTUK MENJELAJAHI",
    focus: "BIDANG UTAMA",
    focusItems: ["NETWORK ENGINEERING", "IT INFRASTRUCTURE", "SISTEM CCTV", "LINUX & DEPLOYMENT SISTEM"],
    aboutEyebrow: "01 / TENTANG SAYA",
    aboutTitle: "Profil profesional",
    aboutNote: "Menghubungkan kebutuhan operasional dengan implementasi teknologi yang andal.",
    aboutLead: "Profesional IT dengan pengalaman lebih dari 3 tahun di bidang infrastruktur IT, operasional jaringan, dan technical support.",
    aboutP1: "Berpengalaman dalam perencanaan topologi jaringan, instalasi, konfigurasi, dan pemeliharaan perangkat Cisco dan MikroTik, sistem CCTV, serta troubleshooting infrastruktur IT.",
    aboutP2: "Memiliki pengalaman langsung menggunakan Linux dan Raspberry Pi 4 Model B, termasuk instalasi OS, konfigurasi jaringan, dan deployment service untuk kebutuhan proyek data dan sensor.",
    aboutP3: "Memiliki pengalaman koordinasi lapangan dan kepemimpinan tim teknis, dengan pendekatan praktis dalam implementasi, troubleshooting, dan kesiapan operasional.",
    currentRole: "POSISI SAAT INI",
    educationLabel: "PENDIDIKAN",
    workApproach: "PENDEKATAN KERJA",
    currentCompany: "PT Sukma Abadi Indonesia",
    educationValue: "Sistem Informasi",
    educationPlace: "Institut Digital Ekonomi LPKIA Bandung",
    approachValue: "Analisis · Implementasi · Pemeliharaan",
    approachNote: "Eksekusi teknis & dukungan operasional",
    skillsEyebrow: "02 / KEAHLIAN TEKNIS",
    skillsTitle: "Kapabilitas teknis",
    skillsNote: "Perangkat dan kompetensi yang diterapkan dalam pekerjaan maupun proyek langsung.",
    experienceEyebrow: "03 / PENGALAMAN",
    experienceTitle: "Perjalanan profesional",
    experienceNote: "Peran dan tanggung jawab dalam operasional IT, infrastruktur, dan pekerjaan lapangan.",
    professionalExperience: "PENGALAMAN PROFESIONAL",
    projectsEyebrow: "04 / PROYEK PILIHAN",
    projectsTitle: "Sorotan pekerjaan & proyek",
    projectsNote: "Implementasi terpilih, pekerjaan lab, dan pengalaman teknis.",
    featured: "PROYEK UNGGULAN",
    hnmsTitle: "Home Network Management System",
    hnmsSubtitle: "Platform monitoring berbasis Raspberry Pi untuk jaringan rumah dan lingkungan homelab.",
    hnmsDescription: "HNMS menggabungkan pemantauan resource sistem, konektivitas jaringan, telemetry MikroTik, aktivitas klien, DNS filtering, performa NAS, transfer SMB, dan kesehatan disk dalam satu dashboard terautentikasi. Deployment ini menggabungkan tampilan live dengan pengumpulan histori terjadwal dan proses backup independen.",
    hnmsRoleTitle: "Kontribusi langsung saya",
    hnmsRole: "Mendefinisikan kebutuhan, mengonfigurasi jaringan fisik dan layanan, melakukan deployment application stack, mengintegrasikan sumber monitoring, menangani troubleshooting service dan permission, serta memvalidasi sistem yang berjalan. Proyek dikembangkan dengan bantuan AI; implementasi dan validasi dilakukan secara langsung.",
    hnmsStack: "TEKNOLOGI",
    hnmsArchitecture: "ARSITEKTUR SISTEM",
    hnmsTopology: "TOPOLOGI JARINGAN",
    hnmsDashboard: "PRATINJAU DASHBOARD",
    dashboardPreviewTitle: "Jelajahi antarmuka HNMS",
    dashboardStaticLabel: "SCREENSHOT STATIS",
    dashboardNote: "Galeri tangkapan antarmuka dari deployment HNMS. Ini merupakan pratinjau visual, bukan koneksi dashboard live untuk publik.",
    certificateFileLink: "Unduh sertifikat",
    hnmsValidation: "RINGKASAN VALIDASI",
    hnmsValidationNote: "Hasil pengujian yang teramati pada rangkaian pengujian terdokumentasi; bukan jaminan performa.",
    hnmsMetrics: [
      ["9", "modul dashboard"],
      ["65", "metrik historis"],
      ["30 hari", "retensi histori"],
      ["12/12", "pengujian regresi HTTP berhasil"]
    ],
    hnmsExtra: "Pengujian restore terpisah berhasil memulihkan 3.176 record dari 65 jenis metrik, dan pemeriksaan integritas SQLite berhasil.",
    projectDisclaimer: "Deskripsi proyek membedakan implementasi langsung, simulasi lab, dan pengalaman lapangan. Identitas perangkat jaringan dan kredensial sensitif sengaja tidak ditampilkan.",
    credentialsEyebrow: "05 / SERTIFIKASI",
    credentialsTitle: "Sertifikasi & kredensial",
    credentialsNote: "Pelatihan dan kredensial profesional yang mendukung fondasi kompetensi IT.",
    credentialLink: "Lihat kredensial",
    educationEyebrow: "06 / PENDIDIKAN",
    educationTitle: "Pendidikan",
    ongoing: "SEDANG BERJALAN",
    completed: "SELESAI",
    notGraduated: "Masih menempuh pendidikan — belum lulus",
    contactEyebrow: "07 / HUBUNGI SAYA",
    contactTitleA: "Mari membangun sesuatu",
    contactTitleB: "yang andal bersama.",
    contactDescription: "Terbuka untuk peluang profesional, kolaborasi teknis, dan diskusi seputar jaringan serta infrastruktur IT.",
    sendEmail: "Kirim email",
    footer: "Dibangun dengan tujuan.",
    backTop: "KEMBALI KE ATAS",
    viewArchitecture: "Lihat arsitektur",
    viewTopology: "Lihat topologi",
    readCaseStudy: "Baca studi kasus teknis"
  }
} as const;

const skillGroups = [
  { title: "NETWORK ENGINEERING", icon: Network, skills: ["MikroTik RouterOS", "Cisco Networking", "TCP/IP & IP Addressing", "DHCP, NAT & Firewall", "Routing & Switching", "Network Troubleshooting"] },
  { title: "IT INFRASTRUCTURE", icon: Server, skills: ["Network Installation", "Topology Design", "Structured Cabling", "Preventive Maintenance", "Infrastructure Support"] },
  { title: "CCTV SYSTEMS", icon: Camera, skills: ["IP Camera", "NVR / DVR", "PoE Infrastructure", "CCTV Installation", "System Troubleshooting"] },
  { title: "LINUX & SYSTEMS", icon: Terminal, skills: ["Debian Linux", "Raspberry Pi 4 Model B", "Service Deployment", "Samba NAS", "AdGuard Home", "System Monitoring"] }
];

const experiences = [
  {
    role: "IT Technical Support",
    company: "PT Sukma Abadi Indonesia",
    period: "Jul 2026 – Present",
    points: [
      "Install, configure, monitor, and maintain network infrastructure and CCTV systems.",
      "Configure and troubleshoot Cisco and MikroTik networking equipment.",
      "Design network topologies, install network cabling, and integrate IT devices for project requirements.",
      "Support a Transportation Agency (Dishub) project using Raspberry Pi 4 Model B for data and sensor processing, including OS installation, network configuration, and service deployment."
    ],
    pointsId: [
      "Menginstal, mengonfigurasi, memantau, dan memelihara infrastruktur jaringan serta sistem CCTV.",
      "Menangani konfigurasi dan troubleshooting perangkat jaringan Cisco dan MikroTik.",
      "Merancang topologi jaringan, memasang kabel jaringan, dan mengintegrasikan perangkat IT sesuai kebutuhan proyek.",
      "Mendukung proyek Dinas Perhubungan (Dishub) menggunakan Raspberry Pi 4 Model B untuk pengolahan data dan sensor, termasuk instalasi OS, konfigurasi jaringan, dan deployment service."
    ]
  },
  {
    role: "Team Leader IT Support",
    company: "PT Pojok Celebes Mandiri (Pointer by Telkom Indonesia)",
    period: "Aug – Dec 2024",
    points: [
      "Coordinated technical and non-technical IT requirements and routine maintenance of IT facilities.",
      "Worked with the team to maintain operational readiness and coordinate work completion."
    ],
    pointsId: [
      "Mengoordinasikan kebutuhan teknis dan nonteknis IT serta pemeliharaan rutin sarana IT.",
      "Berkoordinasi dengan tim untuk menjaga kesiapan operasional dan penyelesaian pekerjaan."
    ]
  },
  {
    role: "Field Technician Leader",
    company: "CV Victory Inti Sejati",
    period: "Oct 2020 – May 2024",
    points: [
      "Led field technicians in IT installation and technical support activities.",
      "Analyzed customer requirements, handled technical issues, and coordinated field teams."
    ],
    pointsId: [
      "Memimpin kegiatan teknisi lapangan dalam pekerjaan instalasi dan dukungan IT.",
      "Menganalisis kebutuhan pelanggan, menangani gangguan, dan berkoordinasi dengan tim lapangan."
    ]
  }
];

const projects = [
  {
    number: "01", category: "NETWORK ENGINEERING", title: "MikroTik Home Network & Guest Access",
    description: "A practical home network implementation covering private and guest network separation, DHCP, NAT, firewall policies, and MikroTik Hotspot access.",
    descriptionId: "Implementasi jaringan rumah yang mencakup pemisahan jaringan private dan guest, DHCP, NAT, kebijakan firewall, serta akses MikroTik Hotspot.",
    tags: ["MikroTik", "DHCP", "NAT", "Firewall", "Hotspot"], icon: Router, status: "PERSONAL NETWORK LAB"
  },
  {
    number: "02", category: "VPN & CCTV INTEGRATION", title: "Site-to-Site Connectivity with WireGuard",
    description: "A GNS3 lab simulating secure connectivity between remote DVR/NVR networks through a MikroTik WireGuard hub.",
    descriptionId: "Simulasi di GNS3 untuk menghubungkan jaringan DVR/NVR yang terpisah melalui hub WireGuard berbasis MikroTik.",
    tags: ["GNS3", "MikroTik CHR", "WireGuard", "NVR / DVR"], icon: ShieldCheck, status: "NETWORK SIMULATION"
  },
  {
    number: "03", category: "LINUX & EMBEDDED SYSTEM", title: "Raspberry Pi — Data & Sensor Project",
    description: "Collaborative project work involving Raspberry Pi 4 Model B for data and sensor requirements. Responsibilities included OS installation, network configuration, and service deployment.",
    descriptionId: "Pekerjaan proyek kolaboratif menggunakan Raspberry Pi 4 Model B untuk kebutuhan data dan sensor. Tanggung jawab meliputi instalasi OS, konfigurasi jaringan, dan deployment service.",
    tags: ["Raspberry Pi 4", "Linux", "Networking", "Deployment"], icon: Cpu, status: "COLLABORATIVE PROJECT"
  },
  {
    number: "04", category: "CCTV & INFRASTRUCTURE", title: "CCTV Network Infrastructure",
    description: "Field experience installing and troubleshooting IP cameras, NVR systems, PoE switching, structured cabling, and network connectivity.",
    descriptionId: "Pengalaman lapangan dalam instalasi dan troubleshooting IP camera, sistem NVR, PoE switching, structured cabling, dan konektivitas jaringan.",
    tags: ["IP Camera", "NVR", "PoE", "Structured Cabling"], icon: Camera, status: "FIELD EXPERIENCE"
  }
];

const dashboardScreenshots = [
  { label: "Overview", labelId: "Ringkasan", src: "/images/hnms/dashboard-overview.webp", alt: "HNMS system overview dashboard" },
  { label: "Network", labelId: "Jaringan", src: "/images/hnms/screenshots/network.webp", alt: "HNMS network monitoring dashboard" },
  { label: "MikroTik", labelId: "MikroTik", src: "/images/hnms/screenshots/mikrotik.webp", alt: "HNMS MikroTik router monitoring dashboard" },
  { label: "Clients", labelId: "Klien", src: "/images/hnms/screenshots/clients.webp", alt: "HNMS clients and hotspot dashboard" },
  { label: "AdGuard", labelId: "AdGuard", src: "/images/hnms/screenshots/adguard.webp", alt: "HNMS AdGuard Home monitoring dashboard" },
  { label: "NAS", labelId: "NAS", src: "/images/hnms/screenshots/nas.webp", alt: "HNMS NAS storage monitoring dashboard" },
  { label: "SMB Transfer", labelId: "Transfer SMB", src: "/images/hnms/screenshots/smb.webp", alt: "HNMS SMB transfer monitoring dashboard" },
  { label: "HDD Health", labelId: "Kesehatan HDD", src: "/images/hnms/screenshots/hdd-health.webp", alt: "HNMS HDD SMART health dashboard" },
  { label: "History", labelId: "Histori", src: "/images/hnms/screenshots/history.webp", alt: "HNMS historical monitoring dashboard" }
];

const certifications = [
  { name: "CGSA-CCTV", issuer: "Hikvision", logo: "/logos/hikvision.svg", date: "Sep 2026 – Sep 2031", credential: "", file: "/certificates/hikvision-cgsa-cctv.pdf" },
  { name: "NSE 2 Certified in Cybersecurity", issuer: "Fortinet", logo: "/logos/fortinet.svg", date: "Sep 2026 – Sep 2028", credential: "https://www.credly.com/badges/c22611fe-c7c6-435a-a41c-9f3c96f9e43b/linked_in_profile", file: "/certificates/fortinet-nse-2.pdf" },
  { name: "Information Technology Fundamentals", issuer: "IBM", logo: "/logos/ibm.svg", date: "Aug 2026", credential: "https://www.credly.com/badges/e42d57e5-76b2-4078-a92a-dd045c35a61f/linked_in_profile", file: "/certificates/ibm-it-fundamentals.pdf" },
  { name: "Network Technician Career Path", issuer: "Cisco", logo: "/logos/cisco.svg", date: "Aug 2026", credential: "https://www.credly.com/badges/a2ac28a6-cc35-46d1-a764-6b03ce6c210d/linked_in_profile", file: "/certificates/cisco-network-technician-career-path.pdf" },
  { name: "Networking Basics", issuer: "Cisco", logo: "/logos/cisco.svg", date: "Aug 2026", credential: "https://www.credly.com/badges/a255ef26-0d44-4da6-95a1-c6e0bcb3b11a/linked_in_profile", file: "/certificates/cisco-networking-basics.pdf" }
];

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedDashboardScreen, setSelectedDashboardScreen] = useState(0);
  const t = translations[language];
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const closeMenu = () => setMenuOpen(false);
  const cvPath = language === "en" ? "/Rezar_Septian_Juhana_CV_EN.pdf" : "/Rezar_Septian_Juhana_CV_ID.pdf";
  const activeDashboardScreen = dashboardScreenshots[selectedDashboardScreen];

  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu} aria-label="Rezar Septian Juhana home">
          <span className="brand-mark">RS</span>
          <span>REZAR<span className="brand-dot">.</span></span>
        </a>
        <div className="header-right">
          <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
            {t.nav.map((label, index) => {
              const hrefs = ["#about", "#skills", "#experience", "#projects", "#certifications", "#contact"];
              return <a key={hrefs[index]} href={hrefs[index]} onClick={closeMenu}>{label}</a>;
            })}
            <a className="nav-cta" href={`mailto:${email}`} onClick={closeMenu}>{t.contact} <ArrowUpRight size={15} /></a>
          </nav>
          <div className="language-switch" aria-label="Select language">
            <button className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
            <button className={language === "id" ? "active" : ""} onClick={() => setLanguage("id")} aria-pressed={language === "id"}>ID</button>
          </div>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <div id="main-content">
        <section className="hero container" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> {t.availability}</div>
            <p className="hero-kicker">{t.kicker}</p>
            <h1>{t.heroTitleA}<br /><span>{t.heroTitleB}</span> {t.heroTitleC}</h1>
            <p className="hero-description">{t.heroDescription}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">{t.explore} <ArrowRight size={17} /></a>
              <a className="button button-ghost" href={cvPath} target="_blank" rel="noreferrer"><Download size={16} /> {t.download}</a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={15} /> {t.location}</span>
              <span className="meta-divider" aria-hidden="true" />
              <span>Networking · Infrastructure · Systems</span>
            </div>
          </div>

          <div className="hero-visual" aria-label={language === "en" ? "Technical focus illustration" : "Ilustrasi fokus teknis"}>
            <div className="infra-panel">
              <div className="infra-panel-head">
                <span><i className="pulse" /> ENGINEERING TOOLKIT</span>
                <span>RS / 01</span>
              </div>
              <div className="infra-console">
                <div className="infra-console-top"><span>FIELD + LAB</span><span>CORE CAPABILITIES</span></div>
                <p>Infrastructure / Network Systems</p>
                <strong>Design. Deploy. Troubleshoot.</strong>
                <div className="infra-capabilities">
                  <div><span>01</span><Network size={16} /><b>Network infrastructure</b><em>CORE</em></div>
                  <div><span>02</span><Server size={16} /><b>Systems & services</b><em>BUILD</em></div>
                  <div><span>03</span><ShieldCheck size={16} /><b>CCTV integration</b><em>FIELD</em></div>
                  <div><span>04</span><Terminal size={16} /><b>Linux deployment</b><em>LAB</em></div>
                </div>
              </div>
              <div className="infra-flow" aria-hidden="true">
                <div className="infra-node"><Router size={19} /><span>NETWORK</span></div>
                <i />
                <div className="infra-node"><Cpu size={19} /><span>COMPUTE</span></div>
                <i />
                <div className="infra-node"><ShieldCheck size={19} /><span>SECURITY</span></div>
              </div>
              <div className="infra-panel-foot"><span>MIKROTIK / CISCO / LINUX</span><span>01—04</span></div>
            </div>
            <div className="floating-chip chip-top"><Network size={15} /> Network Operations</div>
            <div className="floating-chip chip-bottom"><Cpu size={15} /> Raspberry Pi / Linux</div>
          </div>
          <a href="#about" className="scroll-cue"><ArrowDown size={15} /> {t.scroll}</a>
        </section>
      </div>

      <section className="intro-strip">
        <div className="container strip-inner">
          <span>{t.focus}</span>
          {t.focusItems.map((item, i) => <span className="focus-item" key={item}>{item}{i < t.focusItems.length - 1 && <i />}</span>)}
        </div>
      </section>

      <section className="section container" id="about">
        <SectionHeading eyebrow={t.aboutEyebrow} title={t.aboutTitle} note={t.aboutNote} />
        <ScrollReveal>
          <div className="about-grid">
            <div className="about-main">
              <p className="lead">{t.aboutLead}</p>
              <p>{t.aboutP1}</p>
              <p>{t.aboutP2}</p>
              <p>{t.aboutP3}</p>
            </div>
            <div className="about-aside">
              <div className="info-card"><span className="info-label">{t.currentRole}</span><strong>IT Technical Support</strong><span>{t.currentCompany}</span></div>
              <div className="info-card"><span className="info-label">{t.educationLabel}</span><strong>{t.educationValue}</strong><span>{t.educationPlace}</span></div>
              <div className="info-card"><span className="info-label">{t.workApproach}</span><strong>{t.approachValue}</strong><span>{t.approachNote}</span></div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="section section-alt" id="skills">
        <div className="container">
          <SectionHeading eyebrow={t.skillsEyebrow} title={t.skillsTitle} note={t.skillsNote} />
          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              const titlesId = ["NETWORK ENGINEERING", "INFRASTRUKTUR IT", "SISTEM CCTV", "LINUX & SISTEM"];
              return (
                <ScrollReveal key={group.title} delay={index * 70}>
                  <article className="skill-card">
                    <div className="skill-icon"><Icon size={21} /></div>
                    <h3>{language === "en" ? group.title : titlesId[index]}</h3>
                    <div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section container" id="experience">
        <SectionHeading eyebrow={t.experienceEyebrow} title={t.experienceTitle} note={t.experienceNote} />
        <ScrollReveal>
          <div className="timeline">
            {experiences.map((item, index) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
                <div className="timeline-content">
                  <div className="timeline-top"><span>{item.period}</span><span className="timeline-type">{t.professionalExperience}</span></div>
                  <h3>{language === "id" && index === 2 ? "Leader Lapangan Teknisi" : item.role}</h3>
                  <h4>{item.company}</h4>
                  <ul>{(language === "en" ? item.points : item.pointsId).map(point => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="section section-alt" id="projects">
        <div className="container">
          <SectionHeading eyebrow={t.projectsEyebrow} title={t.projectsTitle} note={t.projectsNote} />
          <ScrollReveal>
            <article className="featured-project">
              <div className="featured-project-copy">
                <div className="featured-label"><span className="pulse" /> {t.featured}</div>
                <p className="project-category">RASPBERRY PI / NETWORK MONITORING</p>
                <h3>{t.hnmsTitle}</h3>
                <p className="featured-subtitle">{t.hnmsSubtitle}</p>
                <p className="featured-description">{t.hnmsDescription}</p>
                <div className="project-tags featured-tags">{["Raspberry Pi 4B", "Debian 13", "Python / Flask", "Gunicorn", "Nginx", "MikroTik API", "SQLite", "systemd", "AdGuard Home", "Samba"].map(tag => <span key={tag}>{tag}</span>)}</div>
                <a className="case-study-link" href="/projects/hnms/HNMS-Technical-Case-Study.pdf" target="_blank" rel="noreferrer"><FileText size={15} /> {t.readCaseStudy} <ArrowUpRight size={14} /></a>
                <div className="contribution-box">
                  <strong>{t.hnmsRoleTitle}</strong>
                  <p>{t.hnmsRole}</p>
                </div>
              </div>
              <div className="dashboard-gallery">
                <div className="dashboard-gallery-heading">
                  <div><p className="project-category">{t.hnmsDashboard}</p><h4>{t.dashboardPreviewTitle}</h4></div>
                  <span className="snapshot-label">{t.dashboardStaticLabel}</span>
                </div>
                <a className="dashboard-preview-image" href={activeDashboardScreen.src} target="_blank" rel="noreferrer" aria-label={`${activeDashboardScreen.label} dashboard screenshot`}>
                  <Image key={activeDashboardScreen.src} src={activeDashboardScreen.src} alt={activeDashboardScreen.alt} width={1366} height={640} sizes="(max-width: 900px) 100vw, 50vw" />
                  <span>{language === "en" ? activeDashboardScreen.label : activeDashboardScreen.labelId} <ArrowUpRight size={14} /></span>
                </a>
                <div className="dashboard-tabs" role="tablist" aria-label="HNMS dashboard sections">
                  {dashboardScreenshots.map((screen, index) => (
                    <button key={screen.src} type="button" role="tab" aria-selected={selectedDashboardScreen === index} className={selectedDashboardScreen === index ? "active" : ""} onClick={() => setSelectedDashboardScreen(index)}>
                      {language === "en" ? screen.label : screen.labelId}
                    </button>
                  ))}
                </div>
                <p className="dashboard-gallery-note">{t.dashboardNote}</p>
              </div>
            </article>
          </ScrollReveal>

          <div className="hnms-metrics-heading"><span>{t.hnmsValidation}</span><p>{t.hnmsValidationNote}</p></div>
          <div className="hnms-metrics">
            {t.hnmsMetrics.map(([value, label]) => <div className="metric-card" key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
          <p className="hnms-extra"><CheckCircle2 size={16} /> {t.hnmsExtra}</p>

          <div className="hnms-diagrams">
            <article className="diagram-card">
              <div className="diagram-heading"><div><span>01 / {t.hnmsTopology}</span><h3>{language === "en" ? "Physical & logical topology" : "Topologi fisik & logis"}</h3></div><a href="/images/hnms/network-topology.webp" target="_blank" rel="noreferrer">{t.viewTopology} <ExternalLink size={13} /></a></div>
              <a href="/images/hnms/network-topology.webp" target="_blank" rel="noreferrer"><Image src="/images/hnms/network-topology.webp" alt="Sanitized HNMS home network topology" width={1445} height={1024} sizes="(max-width: 900px) 100vw, 50vw" /></a>
            </article>
            <article className="diagram-card">
              <div className="diagram-heading"><div><span>02 / {t.hnmsArchitecture}</span><h3>{language === "en" ? "Application architecture" : "Arsitektur aplikasi"}</h3></div><a href="/images/hnms/system-architecture.webp" target="_blank" rel="noreferrer">{t.viewArchitecture} <ExternalLink size={13} /></a></div>
              <a href="/images/hnms/system-architecture.webp" target="_blank" rel="noreferrer"><Image src="/images/hnms/system-architecture.webp" alt="HNMS application architecture diagram" width={1445} height={1024} sizes="(max-width: 900px) 100vw, 50vw" /></a>
            </article>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <ScrollReveal key={project.number} delay={index * 70}>
                  <article className="project-card">
                    <div className="project-card-top"><span>{project.number} / {project.category}</span><Icon size={18} /></div>
                    <p className="project-status">{project.status}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{language === "en" ? project.description : project.descriptionId}</p>
                    <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
          <p className="project-footnote"><ShieldCheck size={15} /> {t.projectDisclaimer}</p>
        </div>
      </section>

      <section className="section container" id="certifications">
        <SectionHeading eyebrow={t.credentialsEyebrow} title={t.credentialsTitle} note={t.credentialsNote} />
        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <ScrollReveal key={cert.name} delay={index * 60}>
              <article className="certification-card">
                <div className="certification-icon"><Image src={cert.logo} alt={`${cert.issuer} logo`} width={48} height={48} /></div>
                <div className="certification-content">
                  <span className="certification-issuer">{cert.issuer}</span>
                  <h3>{cert.name}</h3>
                  <div className="certification-footer">
                    <span className="certification-year">{cert.date}</span>
                    <div className="certification-actions">
                      {cert.credential && <a href={cert.credential} target="_blank" rel="noopener noreferrer" className="certification-link">{t.credentialLink} <ArrowUpRight size={13} /></a>}
                      <a href={cert.file} download className="certification-file-link"><Download size={12} /> {t.certificateFileLink}</a>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="section section-alt" id="education">
        <div className="container">
          <SectionHeading eyebrow={t.educationEyebrow} title={t.educationTitle} />
          <div className="education-grid">
            <ScrollReveal><article className="education-card"><span className="education-year">SEP 2021 – PRESENT</span><span className="education-status">{t.ongoing}</span><h3>Institut Digital Ekonomi LPKIA</h3><p>{language === "en" ? "Information Systems" : "Sistem Informasi"}</p><span className="education-note">{t.notGraduated}</span></article></ScrollReveal>
            <ScrollReveal delay={80}><article className="education-card"><span className="education-year">JUN 2017 – JUN 2020</span><span className="education-status completed">{t.completed}</span><h3>SMK Informatika Bandung</h3><p>{language === "en" ? "Software Engineering" : "Rekayasa Perangkat Lunak"}</p></article></ScrollReveal>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <ScrollReveal>
          <div className="container contact-inner">
            <p className="eyebrow">{t.contactEyebrow}</p>
            <h2>{t.contactTitleA}<br /><span>{t.contactTitleB}</span></h2>
            <p className="contact-copy">{t.contactDescription}</p>
            <a className="button button-primary contact-button" href={`mailto:${email}`}>{t.sendEmail} <ArrowUpRight size={17} /></a>
            <div className="contact-details">
              <a href={`mailto:${email}`}><Mail size={17} /> {email}</a>
              <a href={github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ExternalLink size={13} /></a>
              <a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ExternalLink size={13} /></a>
              <span><MapPin size={17} /> Bandung, Indonesia</span>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="#home" className="brand"><span className="brand-mark">RS</span><span>REZAR<span className="brand-dot">.</span></span></a>
          <p>© {new Date().getFullYear()} Rezar Septian Juhana. {t.footer}</p>
          <a href="#home" className="back-top">{t.backTop} ↑</a>
        </div>
      </footer>
    </main>
  );
}
