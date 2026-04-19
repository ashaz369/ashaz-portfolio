"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Moon,
  Sun,
  Download,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Menu,
  X,
  Shield,
  Terminal,
  Lock,
  Cpu,
} from "lucide-react";

const profileImage = "/ashaz-photo.jpeg";

export default function AshazPortfolio() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = useMemo(
    () => [
      { label: "root", href: "#home" },
      { label: "about", href: "#about" },
      { label: "projects", href: "#projects" },
      { label: "contact", href: "#contact" },
    ],
    []
  );

  const projects = [
    {
      title: "Disk Acquisition & Analysis",
      description:
        "Forensic disk imaging, hashing, verification, deleted file recovery, and artefact extraction using structured forensic procedures.",
      tags: ["Forensics", "Hashing", "Evidence"],
      icon: Shield,
    },
    {
      title: "Network Design with Packet Tracer",
      description:
        "Designed and simulated networks, configured routers and switches, applied subnetting, and tested connectivity with structured troubleshooting.",
      tags: ["Networking", "Cisco", "Troubleshooting"],
      icon: Cpu,
    },
    {
      title: "Cryptography & Web Security",
      description:
        "Worked with encryption concepts, hashing, secure communication, GDPR awareness, and secure web application fundamentals.",
      tags: ["Crypto", "Web Security", "Privacy"],
      icon: Lock,
    },
  ];

  const theme = darkMode
    ? {
        page: "bg-[#070303] text-[#ffd7d7]",
        panel: "bg-black/50 border-[#ff2a2a]/20",
        soft: "bg-[#100606]/80 border-[#ff2a2a]/20",
        text: "text-[#ff9d9d]",
        muted: "text-[#9a5f5f]",
        accent: "text-[#ff2a2a]",
        buttonPrimary: "bg-[#ff2a2a] text-black hover:bg-[#ff6b6b]",
        buttonSecondary: "border-[#ff2a2a]/35 text-[#ffd7d7] hover:bg-[#ff2a2a]/10",
        nav: "bg-black/70 border-[#ff2a2a]/20",
        grid: "linear-gradient(rgba(255,42,42,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,42,42,0.08) 1px, transparent 1px)",
      }
    : {
        page: "bg-[#fff2f2] text-[#240606]",
        panel: "bg-white/85 border-[#9f0a0a]/20",
        soft: "bg-white border-[#9f0a0a]/20",
        text: "text-[#5d1f1f]",
        muted: "text-[#8b4d4d]",
        accent: "text-[#9f0a0a]",
        buttonPrimary: "bg-[#240606] text-[#ffd7d7] hover:bg-[#3a0a0a]",
        buttonSecondary: "border-[#9f0a0a]/35 text-[#240606] hover:bg-[#9f0a0a]/10",
        nav: "bg-white/80 border-[#9f0a0a]/20",
        grid: "linear-gradient(rgba(159,10,10,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(159,10,10,0.08) 1px, transparent 1px)",
      };

  return (
    <div className={`relative min-h-screen overflow-x-hidden font-mono ${theme.page} transition-colors duration-300`}>
      <div className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundImage: theme.grid, backgroundSize: "36px 36px" }} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,42,42,0.14),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,42,42,0.10),transparent_22%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background:repeating-linear-gradient(to_bottom,transparent,transparent_2px,rgba(255,255,255,0.4)_3px)]" />

      <header className={`sticky top-0 z-50 border-b backdrop-blur-xl ${theme.nav}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#home" className="text-lg font-bold tracking-[0.2em] uppercase">
            ASHAZ.EXE
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className={`text-sm uppercase tracking-[0.2em] transition hover:opacity-100 ${theme.text}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`rounded-full border p-2 transition ${theme.buttonSecondary}`}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <a
              href="/ashaz-cv.pdf" download
              className={`hidden rounded-full border px-4 py-2 text-sm font-medium transition md:inline-flex ${theme.buttonSecondary}`}
            >
              download_cv
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`rounded-full border p-2 transition md:hidden ${theme.buttonSecondary}`}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className={`border-t px-6 py-4 md:hidden ${theme.nav}`}>
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`uppercase tracking-[0.18em] ${theme.text}`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="mx-auto grid min-h-[92vh] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className={`mb-4 text-sm uppercase tracking-[0.35em] ${theme.accent}`}>
              [ cyber security ] [ digital forensics ] [ web systems ]
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
              <span className="block">Initializing</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#ff2a2a] via-[#ffb3b3] to-[#ff2a2a] drop-shadow-[0_0_18px_rgba(255,42,42,0.45)]">
                hacker portfolio
              </span>
            </h1>
            <p className={`mt-6 max-w-2xl text-base leading-8 sm:text-lg ${theme.text}`}>
              I&apos;m Ashaz Shakeel, a Cybersecurity and Digital Forensics student focused on network analysis,
              digital investigations, system security, and building clean, high-impact digital experiences.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#projects" className={`rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.15em] transition ${theme.buttonPrimary}`}>
                view_projects
              </a>
              <a href="#about" className={`rounded-full border px-6 py-3 text-sm font-semibold uppercase tracking-[0.15em] transition ${theme.buttonSecondary}`}>
                access_profile
              </a>
              <a
                href="/ashaz-cv.pdf" download
                className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold uppercase tracking-[0.15em] transition ${theme.buttonSecondary}`}
              >
                <Download size={16} />
                download_cv
              </a>
            </div>

            <div className={`mt-8 inline-flex rounded-2xl border px-4 py-3 text-sm ${theme.panel}`}>
              <span className={theme.accent}>&gt; status:</span>
              <span className="ml-2">open for internships, projects, and opportunities</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className={`rounded-[2rem] border p-4 shadow-[0_0_40px_rgba(255,42,42,0.10)] backdrop-blur-xl ${theme.panel}`}>
              <div className={`rounded-[1.5rem] border p-6 ${theme.soft}`}>
                <div className="mb-6 flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-[#ff2a2a] shadow-[0_0_12px_#ff2a2a]" />
                  <div className="h-3 w-3 rounded-full bg-[#ff8a8a]" />
                  <div className="h-3 w-3 rounded-full bg-[#ffd1d1]" />
                  <span className={`ml-3 text-xs uppercase tracking-[0.25em] ${theme.muted}`}>secure_terminal</span>
                </div>

                <div className="grid gap-6 md:grid-cols-[180px_1fr] md:items-center">
                  <div className="mx-auto h-44 w-44 overflow-hidden rounded-[1.5rem] border border-[#ff2a2a]/30 bg-black">
                    <img src={profileImage} alt="Ashaz Shakeel" className="h-full w-full object-cover" />
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className={`text-sm ${theme.muted}`}>user</p>
                      <h2 className="text-2xl font-semibold tracking-[0.12em] uppercase">Ashaz Shakeel</h2>
                    </div>
                    <div>
                      <p className={`text-sm ${theme.muted}`}>specialization</p>
                      <p className={theme.text}>Cybersecurity • Digital Forensics • Web Security</p>
                    </div>
                    <div>
                      <p className={`text-sm ${theme.muted}`}>core_stack</p>
                      <div className="mt-3 flex flex-wrap gap-3">
                        {[
                          "Wireshark",
                          "Packet Tracer",
                          "Python",
                          "HTML",
                          "MySQL",
                          "Excel",
                        ].map((skill) => (
                          <span key={skill} className={`rounded-full border px-4 py-2 text-sm ${theme.panel}`}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className={`text-sm uppercase tracking-[0.25em] ${theme.accent}`}>about_me</p>
              <h2 className="mt-4 text-3xl font-bold uppercase sm:text-4xl">system profile</h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`rounded-[2rem] border p-8 backdrop-blur-xl ${theme.panel}`}
            >
              <div className={`mb-6 inline-flex items-center gap-3 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] ${theme.soft}`}>
                <Terminal size={14} /> profile_loaded
              </div>
              <p className={`text-base leading-8 sm:text-lg ${theme.text}`}>
                Cybersecurity and Digital Forensics student with hands-on experience in network analysis,
                digital forensics, and system security. Skilled in Wireshark, Packet Tracer, Python,
                and structured technical problem solving.
              </p>
              <p className={`mt-6 text-base leading-8 sm:text-lg ${theme.text}`}>
                I enjoy combining technical depth with presentation quality, whether I&apos;m working on
                forensic investigation workflows, secure systems, networking tasks, or modern web projects.
                My goal is to bring both precision and creativity into every build.
              </p>
              <p className={`mt-6 text-base leading-8 sm:text-lg ${theme.text}`}>
                Alongside my technical background, I have strong sales and customer-facing experience. As a Technology Product Advisor at Virgin Megastore, I worked with Ultrahuman products where I consistently exceeded sales targets (achieving up to 200% of targets). I actively engaged customers, handled objections, and converted interest into sales through clear communication and product demonstrations.
              </p>
              <p className={`mt-6 text-base leading-8 sm:text-lg ${theme.text}`}>
                I educated customers on biometric tracking, data privacy, and device functionality, building trust and improving purchase decisions. This experience strengthened my ability to combine technical knowledge with real-world business impact, making me effective in both technical and commercial environments.
              </p>
            </motion.div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className={`text-sm uppercase tracking-[0.25em] ${theme.accent}`}>projects</p>
              <h2 className="mt-4 text-3xl font-bold uppercase sm:text-4xl">mission logs</h2>
            </div>
            <p className={`max-w-2xl ${theme.muted}`}>
              Selected work aligned with my cybersecurity, digital forensics, cryptography, and networking background.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className={`group overflow-hidden rounded-[2rem] border backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(255,42,42,0.12)] ${theme.panel}`}
                >
                  <div className="border-b border-[#ff2a2a]/15 p-6">
                    <div className="flex items-center justify-between">
                      <div className="rounded-2xl border border-[#ff2a2a]/20 bg-[#ff2a2a]/10 p-3">
                        <Icon size={24} className={theme.accent} />
                      </div>
                      <ExternalLink size={18} className={theme.muted} />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold uppercase tracking-[0.08em]">{project.title}</h3>
                    <p className={`mt-4 leading-7 ${theme.text}`}>{project.description}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className={`rounded-full border px-3 py-1 text-xs uppercase tracking-wide ${theme.panel}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`grid gap-8 rounded-[2rem] border p-8 backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr] lg:p-10 ${theme.panel}`}
          >
            <div>
              <p className={`text-sm uppercase tracking-[0.25em] ${theme.accent}`}>contact</p>
              <h2 className="mt-4 text-3xl font-bold uppercase sm:text-4xl">open channel</h2>
              <p className={`mt-6 max-w-2xl text-base leading-8 ${theme.text}`}>
                Available for internships, entry-level IT roles, cybersecurity opportunities, collaborations,
                and creative digital work.
              </p>
            </div>

            <div className={`space-y-5 rounded-[1.5rem] border p-6 ${theme.soft}`}>
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-1" />
                <div>
                  <p className={`text-sm ${theme.muted}`}>email</p>
                  <a href="mailto:ashazshakeel02@gmail.com" className="text-lg font-medium hover:underline">
                    ashazshakeel02@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-1" />
                <div>
                  <p className={`text-sm ${theme.muted}`}>phone</p>
                  <p className="text-lg font-medium">+971 55 927 2094</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1" />
                <div>
                  <p className={`text-sm ${theme.muted}`}>location</p>
                  <p className="text-lg font-medium">Dubai, United Arab Emirates</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
