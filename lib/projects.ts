export type ProjectFilterCategory =
  | "All"
  | "AI & SaaS"
  | "Healthcare"
  | "Client Work";

export type ProjectIconKey =
  | "map-pin"
  | "stethoscope"
  | "book-open"
  | "graduation-cap"
  | "pill"
  | "bot"
  | "shopping-bag";

export interface ArchitectureSurface {
  surface: string;
  role: string;
  stack: string[];
}

export interface EngineeringChallenge {
  challenge: string;
  solution: string;
}

export interface CategorizedStack {
  group: string;
  items: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  filterTags: Exclude<ProjectFilterCategory, "All">[];
  featured: boolean;
  isClientWork: boolean;
  isPrivateRepo: boolean;
  image: string;
  imageAlt: string;
  isLiveScreenshot?: boolean;
  problem: string;
  solution: string;
  impact: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  icon: ProjectIconKey;
  accentColor: string;
  overview: string;
  architecture: ArchitectureSurface[];
  challenges: EngineeringChallenge[];
  categorizedStack: CategorizedStack[];
}

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  "All",
  "AI & SaaS",
  "Healthcare",
  "Client Work",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "coatsync",
    title: "CoatSync",
    subtitle: "Live GPS Tracking & Field Operations Platform",
    category: "AI & Field Operations",
    filterTags: ["AI & SaaS"],
    featured: true,
    isClientWork: false,
    isPrivateRepo: true,
    image: "/projects/coatsync.svg",
    imageAlt:
      "CoatSync live GPS map, AI ops copilot, and face attendance dashboard",
    problem:
      "Paint manufacturers lacked real-time visibility into field sales reps, dealer visits, payment collections, and authentic attendance across territories.",
    solution:
      "Built a multi-platform suite (Next.js admin, Express/MongoDB API with Agenda queues, and React Native mobile app) featuring live Google Maps GPS tracking, MLKit face-detection attendance, QR/PDF estimates, and an AI ops copilot.",
    impact:
      "Unified field telemetry, dealer collections, and AI-assisted ops in one platform",
    tech: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "React Native",
      "Google GenAI",
      "Firebase",
      "GCS",
    ],
    icon: "map-pin",
    accentColor: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    overview:
      "CoatSync is an end-to-end field operations and dealer management platform built specifically for paint and coatings companies. It connects territory managers on an admin web console with field sales representatives using a dedicated React Native mobile app.",
    architecture: [
      {
        surface: "Admin Web Console",
        role: "Live GPS fleet map, dealer & territory management, estimates, collections, HR, and AI Ops Copilot.",
        stack: ["Next.js", "TypeScript", "TanStack Query", "TanStack Table", "Google Maps"],
      },
      {
        surface: "Field Rep Mobile App",
        role: "On-device MLKit face-detection check-ins, dealer visit logging, QR/PDF estimate generation, and GPS telemetry.",
        stack: ["React Native", "MLKit Face Detection", "React Navigation", "AsyncStorage"],
      },
      {
        surface: "Backend API & Workers",
        role: "REST API, TOTP/JWT auth, PDFKit & QR generation, Agenda scheduled jobs, and Google GenAI copilot orchestration.",
        stack: ["Node.js", "Express.js", "MongoDB", "Agenda", "Google GenAI", "GCS", "Firebase"],
      },
    ],
    challenges: [
      {
        challenge:
          "Preventing proxy attendance and unverified dealer visits across distributed sales territories.",
        solution:
          "Combined on-device MLKit face detection with geo-fenced GPS coordinates in React Native before allowing shift check-ins or dealer visit submissions.",
      },
      {
        challenge:
          "Generating branded PDF estimates with QR verification and handling scheduled follow-up reminders without blocking API requests.",
        solution:
          "Offloaded PDFKit/QR rendering, cloud uploads to Google Cloud Storage, and recurring territory alerts to Agenda background job queues.",
      },
    ],
    categorizedStack: [
      {
        group: "Frontend & Maps",
        items: ["Next.js", "TypeScript", "TanStack Query", "TanStack Table", "Google Maps"],
      },
      {
        group: "Mobile & On-Device AI",
        items: ["React Native", "MLKit Face Detection", "React Navigation"],
      },
      {
        group: "Backend, AI & Infra",
        items: ["Express.js", "MongoDB", "Agenda", "Google GenAI", "Firebase", "GCS"],
      },
    ],
  },
  {
    slug: "teleprac",
    title: "Teleprac",
    subtitle: "Full-Scale Telemedicine, Pharmacy & Diagnostics Platform",
    category: "Healthcare & Telemedicine",
    filterTags: ["Healthcare", "Client Work"],
    featured: true,
    isClientWork: true,
    isPrivateRepo: true,
    image: "/projects/teleprac.png",
    imageAlt: "Teleprac live healthcare platform homepage screenshot",
    isLiveScreenshot: true,
    problem:
      "Patients needed a single trusted platform to consult doctors, view diagnostic imaging, order medicines, and book lab tests without fragmented portals.",
    solution:
      "Engineered a production Next.js + Express/MongoDB healthcare ecosystem with Agora video consultations, Cornerstone.js DICOM medical imaging, BullMQ background workers, AWS S3 storage, and 188+ SEO-migrated routes.",
    impact:
      "Live production healthcare platform serving doctors, labs, and pharmacies",
    tech: [
      "Next.js",
      "Express.js",
      "MongoDB",
      "Agora",
      "Cornerstone.js",
      "BullMQ",
      "AWS S3",
      "Google GenAI",
    ],
    liveUrl: "https://www.teleprac.com",
    icon: "stethoscope",
    accentColor: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    overview:
      "Teleprac is a live, multi-sided healthcare marketplace connecting patients, certified doctors, diagnostic labs, and pharmacies. The platform supports real-time video consultations, medical imaging review, e-commerce medicine ordering, and comprehensive SEO/security hardening.",
    architecture: [
      {
        surface: "Patient & Provider Web App",
        role: "Doctor discovery, Agora live video consultations, Cornerstone.js DICOM viewer, pharmacy storefront, and lab test booking.",
        stack: ["Next.js", "Radix UI", "Cornerstone.js", "Agora", "Tailwind CSS"],
      },
      {
        surface: "Core Healthcare API",
        role: "Multi-role RBAC (patients, doctors, hospitals, labs, pharmacies, admins), prescriptions, and S3 presigned medical record uploads.",
        stack: ["Node.js", "Express.js", "MongoDB", "AWS S3", "Google GenAI", "Sentry"],
      },
      {
        surface: "Async Workers & Monitoring",
        role: "BullMQ & Agenda queues for notifications, appointment reminders, and background processing with Bull Board observability.",
        stack: ["BullMQ", "Agenda", "Bull Board", "CSP & Security Audits"],
      },
    ],
    challenges: [
      {
        challenge:
          "Migrating from a legacy domain with 188+ ranked doctor and specialty URLs without losing search authority.",
        solution:
          "Implemented deterministic 301 legacy redirect maps, dynamic sitemaps, structured JSON-LD data, and canonical host resolution in Next.js.",
      },
      {
        challenge:
          "Rendering clinical DICOM medical scans and low-latency video consultations directly in the browser.",
        solution:
          "Integrated Cornerstone.js DICOM image loaders alongside token-authenticated Agora video rooms and presigned AWS S3 record access.",
      },
    ],
    categorizedStack: [
      {
        group: "Frontend & Clinical UI",
        items: ["Next.js", "Radix UI", "Cornerstone.js", "Agora", "Tailwind CSS"],
      },
      {
        group: "Backend & Queues",
        items: ["Express.js", "MongoDB", "BullMQ", "Agenda", "Bull Board"],
      },
      {
        group: "Cloud, AI & Security",
        items: ["AWS S3", "Google GenAI", "Sentry", "Strict CSP"],
      },
    ],
  },
  {
    slug: "sshi",
    title: "SSHI",
    subtitle: "Social Science & Humanities International Journal",
    category: "Academic Publishing",
    filterTags: ["Client Work"],
    featured: true,
    isClientWork: true,
    isPrivateRepo: true,
    image: "/projects/sshi.svg",
    imageAlt: "SSHI academic journal editorial portal and volume archive mockup",
    problem:
      "Managing bi-monthly peer-reviewed journal submissions, blind reviewer workflows, volume/issue indexing, and publication fees manually caused editorial bottlenecks.",
    solution:
      "Developed a dual-portal Next.js platform (public reader site + editorial control panel) backed by Express, MongoDB, Cloudinary manuscript storage, Brevo transactional mail, and Razorpay APC checkout.",
    impact:
      "Streamlined end-to-end manuscript submission, peer review, and issue publishing",
    tech: [
      "Next.js",
      "Material UI",
      "Radix UI",
      "Redux Toolkit",
      "Express.js",
      "MongoDB",
      "Razorpay",
      "Cloudinary",
    ],
    icon: "book-open",
    accentColor: "text-sky-400 border-sky-500/30 bg-sky-500/10",
    overview:
      "Social Science & Humanities International (SSHI) is a bi-monthly peer-reviewed academic publishing platform. It provides a public research archive for readers and a dedicated editorial control panel for managing manuscripts, reviewers, volumes, and indexing.",
    architecture: [
      {
        surface: "Public Journal Portal",
        role: "Published volume/issue archive, article pages, indexing metadata, announcements, and author manuscript submission.",
        stack: ["Next.js", "Material UI", "Radix UI", "Redux Toolkit"],
      },
      {
        surface: "Editorial Control Panel (CP)",
        role: "Role-based editorial workflow for manuscript screening, blind peer-review assignment, issue scheduling, and volume publishing.",
        stack: ["Next.js", "MUI X Data Grid", "Redux Toolkit"],
      },
      {
        surface: "Publishing API",
        role: "Manuscript file handling, Razorpay APC payment verification, and automated author/reviewer email notifications.",
        stack: ["Express.js", "MongoDB", "Cloudinary", "Razorpay", "Brevo"],
      },
    ],
    challenges: [
      {
        challenge:
          "Coordinating multi-stage peer-review states between authors, editors, and external reviewers without manual email tracking.",
        solution:
          "Built a structured role-based Control Panel with state transitions, automated Brevo email triggers, and centralized manuscript versioning on Cloudinary.",
      },
      {
        challenge:
          "Handling article processing charge (APC) payments securely within the publication pipeline.",
        solution:
          "Integrated Razorpay checkout and server-side signature verification tied directly to manuscript acceptance states.",
      },
    ],
    categorizedStack: [
      {
        group: "Frontend & Editorial UI",
        items: ["Next.js", "Material UI", "MUI X Data Grid", "Radix UI", "Redux Toolkit"],
      },
      {
        group: "Backend & Storage",
        items: ["Express.js", "MongoDB", "Cloudinary"],
      },
      {
        group: "Payments & Comms",
        items: ["Razorpay", "Brevo", "Nodemailer"],
      },
    ],
  },
  {
    slug: "sabaqly",
    title: "Sabaqly",
    subtitle: "AI Curriculum Tutor & Subjective Paper Scanner",
    category: "EdTech & Generative AI",
    filterTags: ["AI & SaaS"],
    featured: true,
    isClientWork: false,
    isPrivateRepo: true,
    image: "/projects/sabaqly.svg",
    imageAlt:
      "Sabaqly AI curriculum tutor and subjective paper scanner UI mockup",
    problem:
      "Students preparing for board exams lacked curriculum-grounded AI tutoring, handwritten answer grading, and offline-capable revision across web and mobile.",
    solution:
      "Architected an async FastAPI + PostgreSQL (pgvector) RAG backend with WebSocket streaming, Convex real-time sync, Next.js admin console, and an Expo React Native app with KaTeX math rendering and offline caching.",
    impact:
      "Real-time AI tutoring, past-paper OCR grading, and cross-platform sync",
    tech: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Convex",
      "Expo",
      "WebSockets",
      "GCS",
    ],
    icon: "graduation-cap",
    accentColor: "text-violet-400 border-violet-500/30 bg-violet-500/10",
    overview:
      "Sabaqly is a multi-platform AI learning ecosystem tailored for structured board exam preparation. It combines curriculum-indexed RAG tutoring, past-paper practice, handwritten subjective answer scanning, and real-time progress tracking across web and mobile.",
    architecture: [
      {
        surface: "Async FastAPI AI Backend",
        role: "Curriculum PDF ingestion, pgvector semantic retrieval, WebSocket streaming tutor, subjective paper scanner, and Alembic migrations.",
        stack: ["Python", "FastAPI", "SQLAlchemy Async", "PostgreSQL", "pgvector", "WebSockets"],
      },
      {
        surface: "Expo Mobile App",
        role: "Student learning experience with offline TanStack Query persistence, Urdu/English typography, Sentry monitoring, and camera scanning.",
        stack: ["React Native", "Expo", "TanStack Query", "Google Sign-In", "Sentry"],
      },
      {
        surface: "Next.js Admin & Convex Sync",
        role: "Curriculum import management, student & billing console, KaTeX math rendering, and real-time Convex state synchronization.",
        stack: ["Next.js", "Convex", "KaTeX", "Radix UI", "GCS"],
      },
    ],
    challenges: [
      {
        challenge:
          "Keeping AI tutor answers strictly grounded in specific board textbooks and past papers while rendering complex math equations.",
        solution:
          "Built a pgvector-backed curriculum ingestion pipeline in FastAPI and paired WebSocket streaming with KaTeX/remark-math rendering on the client.",
      },
      {
        challenge:
          "Ensuring students in low-connectivity areas can continue revising without losing quiz or reading progress.",
        solution:
          "Configured TanStack Query async storage persistence in Expo alongside Convex real-time sync when connectivity resumes.",
      },
    ],
    categorizedStack: [
      {
        group: "Backend & RAG",
        items: ["Python", "FastAPI", "SQLAlchemy Async", "PostgreSQL", "pgvector", "WebSockets"],
      },
      {
        group: "Web & Real-Time",
        items: ["Next.js", "Convex", "KaTeX", "Radix UI"],
      },
      {
        group: "Mobile & Cloud",
        items: ["React Native", "Expo", "TanStack Query", "Sentry", "GCS"],
      },
    ],
  },
  {
    slug: "dawasphere",
    title: "DawaSphere",
    subtitle: "Multi-Platform Pharmacy & Offline POS Ecosystem",
    category: "Healthcare & Pharmacy SaaS",
    filterTags: ["AI & SaaS", "Healthcare"],
    featured: false,
    isClientWork: false,
    isPrivateRepo: true,
    image: "/projects/dawasphere.svg",
    imageAlt:
      "DawaSphere pharmacy inventory, barcode POS, and mobile scanner mockup",
    problem:
      "Pharmacies struggled with disconnected billing counters, internet outages disrupting POS sales, and manual batch/expiry tracking.",
    solution:
      "Built a 4-surface pharmacy suite: Next.js web portal, offline-first SQLite desktop POS, Expo mobile barcode scanner, and an Express/MongoDB API with Agenda jobs and Gemini AI workflows.",
    impact:
      "Zero-downtime counter billing with unified cloud inventory & expiry alerts",
    tech: [
      "Next.js",
      "Express.js",
      "MongoDB",
      "SQLite",
      "Expo",
      "Google GenAI",
      "Agenda",
      "GCS",
    ],
    icon: "pill",
    accentColor: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    overview:
      "DawaSphere unifies pharmacy retail operations across four surfaces: a Next.js cloud web portal, an offline-capable SQLite desktop POS, an Expo mobile companion for barcode scanning, and an AI-assisted Node.js backend.",
    architecture: [
      {
        surface: "Next.js Web Portal",
        role: "Multi-branch pharmacy analytics, inventory oversight, access control, and ZXing browser barcode lookup.",
        stack: ["Next.js", "TanStack Query", "ZXing", "Framer Motion"],
      },
      {
        surface: "Offline Desktop POS",
        role: "Local SQLite-backed counter billing that continues operating during internet outages and syncs to the cloud.",
        stack: ["React", "better-sqlite3", "Radix UI", "Zod"],
      },
      {
        surface: "Expo Mobile & Backend API",
        role: "Mobile stock scanning, Agenda expiry alerts, and Google GenAI medicine/prescription assistance.",
        stack: ["Expo", "Redux Toolkit", "Express.js", "MongoDB", "Agenda", "Google GenAI", "GCS"],
      },
    ],
    challenges: [
      {
        challenge:
          "Keeping pharmacy billing counters operational when store internet connections drop.",
        solution:
          "Built a local `better-sqlite3` desktop POS layer that commits sales locally and reconciles inventory with MongoDB when online.",
      },
      {
        challenge:
          "Speeding up medicine lookup and batch expiry tracking across thousands of SKUs.",
        solution:
          "Integrated ZXing browser/mobile barcode scanning with automated Agenda background jobs for low-stock and expiry alerts.",
      },
    ],
    categorizedStack: [
      {
        group: "Web & Desktop",
        items: ["Next.js", "React", "better-sqlite3", "Radix UI", "ZXing"],
      },
      {
        group: "Mobile",
        items: ["Expo", "React Native", "Redux Toolkit"],
      },
      {
        group: "Backend & AI",
        items: ["Express.js", "MongoDB", "Agenda", "Google GenAI", "GCS"],
      },
    ],
  },
  {
    slug: "chasezy",
    title: "Chasezy",
    subtitle: "AI Lead Follow-Up & Job Booking Automation",
    category: "AI Automation & CRM",
    filterTags: ["AI & SaaS"],
    featured: false,
    isClientWork: false,
    isPrivateRepo: true,
    image: "/projects/chasezy.svg",
    imageAlt:
      "Chasezy AI lead qualification and automated job booking pipeline mockup",
    problem:
      "Service businesses lost high-intent leads due to slow manual follow-ups after enquiries came in.",
    solution:
      "Created an automated lead-response and booking platform using Next.js, Express/MongoDB, Agenda scheduled follow-up sequences, and a React Native companion app for technicians and owners.",
    impact:
      "Instant AI enquiry qualification and automated appointment conversion",
    tech: [
      "Next.js",
      "Express.js",
      "MongoDB",
      "Agenda",
      "React Native",
      "Tailwind CSS",
      "GCS",
    ],
    icon: "bot",
    accentColor: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    overview:
      "Chasezy helps local service businesses (HVAC, plumbing, home services) respond to new enquiries immediately, qualify lead intent, automate multi-touch follow-ups, and convert leads into booked appointments.",
    architecture: [
      {
        surface: "Next.js Web & Admin",
        role: "SEO-optimized landing pages, lead pipeline cockpit, campaign management, and booking calendar.",
        stack: ["Next.js", "TanStack Query", "Radix UI", "Tailwind CSS"],
      },
      {
        surface: "React Native Companion App",
        role: "Mobile alerts for booked jobs, secure Keychain auth, and real-time lead status updates for field teams.",
        stack: ["React Native", "Zustand", "TanStack Query", "Keychain"],
      },
      {
        surface: "Automation Backend",
        role: "Agenda-powered follow-up sequences, TOTP/JWT security, and Google Cloud Storage asset management.",
        stack: ["Express.js", "MongoDB", "Agenda", "GCS"],
      },
    ],
    challenges: [
      {
        challenge:
          "Ensuring multi-step follow-up sequences stop immediately when a lead replies or books a slot.",
        solution:
          "Tied Agenda job cancellation hooks directly to inbound reply and booking state transitions in MongoDB.",
      },
      {
        challenge:
          "Delivering fast mobile visibility for technicians and business owners on the move.",
        solution:
          "Built a lightweight React Native app with Zustand state and TanStack Query caching for instant job updates.",
      },
    ],
    categorizedStack: [
      {
        group: "Web Frontend",
        items: ["Next.js", "TanStack Query", "Radix UI", "Tailwind CSS"],
      },
      {
        group: "Mobile App",
        items: ["React Native", "Zustand", "React Navigation"],
      },
      {
        group: "Backend & Queues",
        items: ["Express.js", "MongoDB", "Agenda", "GCS"],
      },
    ],
  },
  {
    slug: "darmedicare",
    title: "DarMedicare",
    subtitle: "Online Pharmacy Storefront & Rx Fulfillment",
    category: "Healthcare & E-Commerce",
    filterTags: ["Healthcare", "Client Work"],
    featured: false,
    isClientWork: true,
    isPrivateRepo: true,
    image: "/projects/darmedicare.svg",
    imageAlt:
      "DarMedicare online pharmacy storefront and prescription upload mockup",
    problem:
      "Pharmacy operations needed an online prescription-upload storefront connected directly to counter sales, purchase invoices, and return ledgers.",
    solution:
      "Delivered a Next.js customer storefront and admin portal with Express/MongoDB API, AWS S3 presigned Rx uploads, SendGrid alerts, and a dedicated webhook service.",
    impact:
      "Connected online Rx orders directly with in-store counter POS & inventory",
    tech: [
      "Next.js",
      "Material UI",
      "Radix UI",
      "Redux Toolkit",
      "Express.js",
      "MongoDB",
      "AWS S3",
      "SendGrid",
    ],
    icon: "shopping-bag",
    accentColor: "text-amber-400 border-amber-500/30 bg-amber-500/10",
    overview:
      "DarMedicare is a full-stack online pharmacy and retail fulfillment system. It bridges a customer-facing medicine & prescription storefront with an internal admin portal for counter sales, purchase invoices, and sale returns.",
    architecture: [
      {
        surface: "Customer Storefront",
        role: "Medicine catalog with age/gender/usage filtering, cart & checkout, and secure prescription (Rx) uploads.",
        stack: ["Next.js", "Radix UI", "Redux Toolkit", "Tailwind CSS"],
      },
      {
        surface: "Admin & Counter POS Portal",
        role: "Counter sales with auto-sequenced invoices, purchase invoices, sale returns, and inventory management.",
        stack: ["Next.js", "Material UI", "TanStack Table", "Redux Toolkit"],
      },
      {
        surface: "API & Webhook Service",
        role: "Joi-validated Express API, AWS S3 Rx storage, SendGrid transactional emails, and an isolated webhook listener.",
        stack: ["Express.js", "MongoDB", "AWS S3", "SendGrid", "Joi"],
      },
    ],
    challenges: [
      {
        challenge:
          "Keeping online storefront inventory synchronized with in-store counter sales, purchase invoices, and sale returns.",
        solution:
          "Unified both channels on a single MongoDB stock ledger with atomic counter sequence generation and Joi-validated API endpoints.",
      },
      {
        challenge:
          "Handling sensitive customer prescription uploads securely.",
        solution:
          "Implemented presigned AWS S3 upload flows and isolated webhook processing for order status updates.",
      },
    ],
    categorizedStack: [
      {
        group: "Storefront & Admin",
        items: ["Next.js", "Material UI", "Radix UI", "TanStack Table", "Redux Toolkit"],
      },
      {
        group: "Backend & Webhooks",
        items: ["Express.js", "MongoDB", "Joi"],
      },
      {
        group: "Cloud & Email",
        items: ["AWS S3", "SendGrid"],
      },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
