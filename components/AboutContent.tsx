"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  MapPin,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  Terminal,
  Zap,
} from "lucide-react";

const KEY_STATS = [
  {
    value: "7+",
    label: "Production Systems",
    detail: "SaaS products & client platforms shipped",
  },
  {
    value: "4",
    label: "Target Surfaces",
    detail: "Web, iOS/Android, Desktop POS & APIs",
  },
  {
    value: "AI + MERN",
    label: "Core Architecture",
    detail: "FastAPI/pgvector RAG + Next.js/Node.js",
  },
  {
    value: "End-to-End",
    label: "Delivery Scope",
    detail: "Architecture, UI, queues, cloud & handoff",
  },
];

const DOMAIN_EXPERTISE = [
  {
    title: "Healthcare & Telemedicine",
    icon: Stethoscope,
    accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    description:
      "Built live doctor-patient video consultations (Agora), Cornerstone.js DICOM medical imaging, prescription upload portals, lab bookings, and pharmacy POS.",
    projects: ["Teleprac", "DawaSphere", "DarMedicare"],
  },
  {
    title: "Generative AI & RAG Systems",
    icon: BrainCircuit,
    accent: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    description:
      "Engineered curriculum-grounded RAG pipelines with pgvector, WebSocket token streaming, OCR subjective grading, and AI operations copilots.",
    projects: ["Sabaqly", "CoatSync", "Chasezy"],
  },
  {
    title: "EdTech & Academic Publishing",
    icon: GraduationCap,
    accent: "text-violet-400 border-violet-500/30 bg-violet-500/10",
    description:
      "Delivered multi-platform student learning apps with KaTeX math rendering, offline revision, and peer-reviewed journal editorial & Razorpay workflows.",
    projects: ["Sabaqly", "SSHI"],
  },
  {
    title: "Field Ops & Offline-First POS",
    icon: MapPin,
    accent: "text-amber-400 border-amber-500/30 bg-amber-500/10",
    description:
      "Shipped live Google Maps GPS telemetry, MLKit face-detection attendance, QR/PDF estimates, and offline-first SQLite desktop billing synced to cloud.",
    projects: ["CoatSync", "DawaSphere"],
  },
];

const SKILL_PILLARS = [
  {
    title: "Generative AI & RAG",
    icon: Cpu,
    accent: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    summary:
      "Production LLM orchestration, semantic retrieval, OCR evaluation, and streaming interfaces.",
    skills: [
      "OpenAI API",
      "Google GenAI / Gemini",
      "LangChain",
      "pgvector",
      "Pinecone",
      "RAG Pipelines",
      "AI Agents & Copilots",
      "OCR & Rubric Grading",
    ],
  },
  {
    title: "Backend & Async Queues",
    icon: Server,
    accent: "text-violet-400 border-violet-500/30 bg-violet-500/10",
    summary:
      "High-throughput REST & WebSocket APIs paired with resilient background job processors.",
    skills: [
      "Python",
      "FastAPI",
      "Node.js",
      "Express.js",
      "WebSockets",
      "BullMQ",
      "Agenda",
      "JWT & RBAC Auth",
    ],
  },
  {
    title: "Frontend Engineering",
    icon: Code2,
    accent: "text-sky-400 border-sky-500/30 bg-sky-500/10",
    summary:
      "Accessible, responsive React & Next.js apps with clean state management and SEO.",
    skills: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Material UI",
      "Radix UI",
      "Redux Toolkit",
      "TanStack Query",
    ],
  },
  {
    title: "Mobile & Desktop Apps",
    icon: Smartphone,
    accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    summary:
      "Cross-platform mobile apps and offline-resilient desktop software for field & counter teams.",
    skills: [
      "React Native",
      "Expo",
      "MLKit Face Detection",
      "ZXing Barcode Scanner",
      "Desktop POS (SQLite)",
      "Offline Sync",
    ],
  },
  {
    title: "Databases & Cloud Infra",
    icon: Cloud,
    accent: "text-amber-400 border-amber-500/30 bg-amber-500/10",
    summary:
      "Multi-database modeling, object storage, real-time sync backends, and containerized deploys.",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "Convex",
      "SQLite",
      "AWS S3",
      "Google Cloud Storage",
      "Firebase",
      "Docker & Vercel",
    ],
  },
];

const MILESTONES = [
  {
    phase: "Phase 01",
    title: "Full-Stack MERN & E-Commerce Foundations",
    description:
      "Built end-to-end web applications, admin dashboards, REST APIs, and MongoDB data models — establishing strong fundamentals in clean component architecture, authentication, and payment integrations.",
    highlights: ["Next.js & React", "Express.js & MongoDB", "Admin & Storefront Portals"],
  },
  {
    phase: "Phase 02",
    title: "Enterprise Client Systems & Healthcare Platforms",
    description:
      "Delivered high-stakes production platforms for real businesses, including live telemedicine (Teleprac), online pharmacy fulfillment (DarMedicare), and peer-reviewed academic publishing (SSHI) with performance & security audits.",
    highlights: ["Agora Video & DICOM", "188+ SEO Route Migrations", "BullMQ, S3 & Razorpay"],
  },
  {
    phase: "Phase 03",
    title: "Multi-Platform AI, RAG & Mobile Ecosystems",
    description:
      "Expanded into full ecosystems spanning web, mobile, and desktop — combining FastAPI + pgvector RAG, WebSocket streaming, Convex real-time sync, SQLite offline POS, and React Native/Expo apps across CoatSync, Sabaqly, DawaSphere, and Chasezy.",
    highlights: ["FastAPI & pgvector RAG", "React Native / Expo", "AI Copilots & Automation"],
  },
];

const PRINCIPLES = [
  {
    title: "Production-First Architecture",
    icon: Layers,
    description:
      "Every system is designed for real-world failure modes — background queues (BullMQ/Agenda) for heavy jobs, presigned S3/GCS uploads, and clean separation between web, mobile, and API layers.",
  },
  {
    title: "Security & Performance Audits",
    icon: ShieldCheck,
    description:
      "From strict Content Security Policies (CSP) and RBAC permissions to query indexing, image optimization, and 301 SEO redirects, I ship code that holds up in production audits.",
  },
  {
    title: "Offline & Real-Time Resilience",
    icon: Zap,
    description:
      "Whether it's an offline SQLite pharmacy counter POS or sub-second WebSocket AI streaming, I pick the right sync model so users never get blocked by flaky networks.",
  },
  {
    title: "Founder-Friendly Handoff",
    icon: Building2,
    description:
      "Clear runbooks, typed APIs, and maintainable folder structures so your team — or future engineers — can onboard and iterate without guesswork.",
  },
];

export default function AboutContent() {
  return (
    <div className="relative">
      {/* 1. Personal Story & Key Stats Hero */}
      <section className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>About Ramzan · Full-Stack &amp; AI Engineer</span>
              </div>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
                Engineering{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                  AI-Native Products
                </span>{" "}
                &amp; Multi-Platform Systems
              </h1>

              <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
                I&apos;m Ramzan, a Full-Stack and Generative AI Engineer focused on
                turning complex business workflows into reliable, production-ready
                software. Over the past few years, I&apos;ve designed and shipped{" "}
                <span className="font-semibold text-white">
                  7+ complete systems
                </span>{" "}
                spanning Next.js web portals, Python FastAPI &amp; Node.js APIs,
                React Native/Expo mobile apps, and offline-first desktop POS tools.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Whether I&apos;m partnering with founders to launch an AI SaaS
                from scratch or stepping into an existing client codebase to
                modernize architecture, performance, and security, I care about
                one thing: shipping software that works cleanly under real
                production load.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110"
                >
                  <span>Explore All 7 Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-zinc-200 transition-all hover:border-cyan-500/40 hover:text-white"
                >
                  <Terminal className="h-4 w-4 text-cyan-400" />
                  <span>Book a Technical Call</span>
                </Link>
              </div>
            </div>

            {/* Right: Key Stats Grid */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {KEY_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + idx * 0.06 }}
                  className="rounded-2xl border border-white/[0.08] bg-zinc-900/50 p-5 backdrop-blur-md"
                >
                  <div className="font-mono text-2xl font-bold text-cyan-400 sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white">
                    {stat.label}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {stat.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Domain Expertise Cards */}
      <section className="relative border-t border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Domain Expertise
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Industries &amp; Problem Spaces I&apos;ve Shipped In
            </h2>
            <p className="mt-2.5 text-sm text-zinc-400 sm:text-base">
              Deep hands-on experience building regulated, real-time, and
              multi-surface systems across four core verticals.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DOMAIN_EXPERTISE.map((domain, idx) => {
              const Icon = domain.icon;
              return (
                <motion.div
                  key={domain.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 backdrop-blur-md transition-colors hover:border-cyan-500/30"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${domain.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {domain.title}
                    </h3>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-zinc-400">
                    {domain.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-white/[0.06]">
                    <span className="font-mono text-[11px] text-zinc-500">
                      Shipped:
                    </span>
                    {domain.projects.map((proj) => (
                      <span
                        key={proj}
                        className="rounded-md border border-white/[0.08] bg-zinc-950/70 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {proj}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. 5-Pillar Deep-Dive Skills Matrix */}
      <section className="relative border-t border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Technical Stack
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              5-Pillar Engineering Capabilities
            </h2>
            <p className="mt-2.5 text-sm text-zinc-400 sm:text-base">
              Every tool and framework listed below is actively used in my
              production repositories.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 backdrop-blur-md"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${pillar.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-bold text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                      {pillar.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                    {pillar.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/[0.08] bg-zinc-950/70 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Technical Evolution & Milestones Timeline */}
      <section className="relative border-t border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Engineering Journey
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Technical Evolution &amp; Product Milestones
            </h2>
            <p className="mt-2.5 text-sm text-zinc-400 sm:text-base">
              How my stack evolved from single-app MERN builds to multi-platform
              AI, healthcare, and real-time ecosystems.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {MILESTONES.map((item, idx) => (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 backdrop-blur-md"
              >
                <div>
                  <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300">
                    {item.phase}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-center gap-2 font-mono text-xs text-zinc-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Engineering Principles & How I Work */}
      <section className="relative border-t border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              How I Work
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Engineering Principles
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PRINCIPLES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="flex gap-4 rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 backdrop-blur-md"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-cyan-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
