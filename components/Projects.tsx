"use client";

import { motion } from "framer-motion";
import {
  ExternalLink,
  Code2,
  FileSearch,
  Workflow as WorkflowIcon,
  Bot,
  BarChart3,
  Layers,
} from "lucide-react";

interface Project {
  title: string;
  category: string;
  problem: string;
  solution: string;
  impact: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  icon: typeof FileSearch;
  accentColor: string;
}

const PROJECTS: Project[] = [
  {
    title: "Enterprise RAG Knowledge Assistant",
    category: "Generative AI & RAG",
    problem:
      "Teams wasted hours searching across siloed PDFs, Notion docs, and internal wikis with unreliable keyword search.",
    solution:
      "Engineered a multi-format document ingestion pipeline with semantic chunking, hybrid Pinecone vector search, and citation-backed streaming chat.",
    impact: "94% answer accuracy with verifiable inline page citations",
    tech: ["Next.js", "FastAPI", "LangChain", "Pinecone", "OpenAI"],
    liveUrl: "https://iamramzan.com/#projects",
    githubUrl: "https://github.com/ramxan31",
    icon: FileSearch,
    accentColor: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
  },
  {
    title: "AI-Powered SaaS Workflow Platform",
    category: "MERN + Python Microservices",
    problem:
      "Content and operations teams needed a multi-tenant workspace to automate repetitive research, summarization, and data enrichment.",
    solution:
      "Built a role-based MERN SaaS platform coupled with async Python FastAPI workers for queued LLM batch processing and webhook triggers.",
    impact: "Cut manual data-processing turnaround by 70%",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "FastAPI", "Docker"],
    liveUrl: "https://iamramzan.com/#projects",
    githubUrl: "https://github.com/ramxan31",
    icon: WorkflowIcon,
    accentColor: "text-violet-400 border-violet-500/30 bg-violet-500/10",
  },
  {
    title: "Real-Time Voice/Chat Support Agent",
    category: "Autonomous AI Agents",
    problem:
      "High support ticket volume overwhelmed human agents while static FAQ bots failed to resolve order or account queries.",
    solution:
      "Developed a low-latency WebSocket conversational agent integrated with custom business REST APIs, tool calling, and human-handoff escalation.",
    impact: "Sub-400ms first-token streaming & 62% ticket deflection",
    tech: ["React", "FastAPI", "WebSockets", "LLM", "PostgreSQL"],
    liveUrl: "https://iamramzan.com/#projects",
    githubUrl: "https://github.com/ramxan31",
    icon: Bot,
    accentColor: "text-sky-400 border-sky-500/30 bg-sky-500/10",
  },
  {
    title: "Full-Stack Analytics & Automation Dashboard",
    category: "MERN Full-Stack",
    problem:
      "Operations managers lacked unified visibility into live KPIs, automated job runs, and team-level permissions.",
    solution:
      "Architected a responsive MERN dashboard with RBAC authentication, MongoDB aggregation pipelines, and real-time telemetry charts.",
    impact: "Unified 12+ data streams into one <100ms query cockpit",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS"],
    liveUrl: "https://iamramzan.com/#projects",
    githubUrl: "https://github.com/ramxan31",
    icon: BarChart3,
    accentColor: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Featured Case Studies
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Selected AI &amp; Full-Stack Projects
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Production-grade architectures combining clean MERN/Next.js engineering
              with custom RAG pipelines, agents, and FastAPI backends.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-400 w-fit">
            <Layers className="h-3.5 w-3.5 text-cyan-400" />
            <span>4 Architecture Case Studies</span>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 sm:p-8 backdrop-blur-md transition-all duration-300 hover:border-cyan-500/30 hover:bg-zinc-900/60"
              >
                <div>
                  {/* Top Row: Icon + Category */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium ${project.accentColor}`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{project.category}</span>
                    </div>

                    <span className="font-mono text-xs text-zinc-500">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-cyan-300 sm:text-2xl">
                    {project.title}
                  </h3>

                  {/* Problem / Solution Mini Case Study */}
                  <div className="mt-4 space-y-2.5 text-sm leading-relaxed">
                    <p className="text-zinc-400">
                      <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 mr-2">
                        Problem:
                      </span>
                      {project.problem}
                    </p>
                    <p className="text-zinc-300">
                      <span className="font-mono text-xs uppercase tracking-wider text-cyan-400/90 mr-2">
                        Solution:
                      </span>
                      {project.solution}
                    </p>
                  </div>

                  {/* Impact Highlight */}
                  <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 font-mono text-xs text-emerald-300">
                    <span className="text-zinc-500 mr-1.5">Outcome:</span>
                    {project.impact}
                  </div>
                </div>

                {/* Bottom: Tech Pills + Action Buttons */}
                <div className="mt-6 pt-5 border-t border-white/[0.06] space-y-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/[0.08] bg-zinc-950/70 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.08] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-cyan-500 hover:text-zinc-950"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-transparent px-4 py-2 text-xs font-semibold text-zinc-300 transition-all hover:border-white/[0.25] hover:bg-white/[0.04] hover:text-white"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>GitHub Repo</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
