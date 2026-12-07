"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Server, LayoutTemplate, DatabaseZap } from "lucide-react";

interface SkillCategory {
  title: string;
  subtitle: string;
  icon: typeof BrainCircuit;
  accent: string;
  iconBg: string;
  colSpan: string;
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Generative AI & LLMs",
    subtitle:
      "Designing grounded RAG architectures, autonomous tool-calling agents, and production LLM pipelines.",
    icon: BrainCircuit,
    accent: "from-cyan-500/20 via-transparent to-transparent",
    iconBg: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
    colSpan: "lg:col-span-7",
    skills: [
      "OpenAI API",
      "LangChain",
      "LlamaIndex",
      "RAG Pipelines",
      "Pinecone",
      "Chroma",
      "pgvector",
      "Prompt Engineering",
      "AI Agents",
    ],
  },
  {
    title: "Backend & APIs",
    subtitle:
      "High-throughput async microservices, streaming inference endpoints, and resilient distributed queues.",
    icon: Server,
    accent: "from-violet-500/20 via-transparent to-transparent",
    iconBg: "border-violet-500/30 bg-violet-500/10 text-violet-400",
    colSpan: "lg:col-span-5",
    skills: [
      "Python",
      "FastAPI",
      "Node.js",
      "Express.js",
      "RESTful & WebSocket APIs",
      "Asynchronous Task Queues",
    ],
  },
  {
    title: "Frontend Engineering",
    subtitle:
      "Snappy, accessible interfaces with streaming AI responses, optimistic updates, and clean design systems.",
    icon: LayoutTemplate,
    accent: "from-sky-500/20 via-transparent to-transparent",
    iconBg: "border-sky-500/30 bg-sky-500/10 text-sky-400",
    colSpan: "lg:col-span-5",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "State Management",
    ],
  },
  {
    title: "Database & DevOps",
    subtitle:
      "Scalable data modeling, containerized deployments, and reliable CI/CD across cloud providers.",
    icon: DatabaseZap,
    accent: "from-emerald-500/20 via-transparent to-transparent",
    iconBg: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    colSpan: "lg:col-span-7",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "Docker",
      "Git",
      "AWS",
      "Vercel",
      "Render",
    ],
  },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Core Tech Stack &amp; Expertise
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineered for Scale, Speed &amp; Intelligence.
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            A cohesive full-stack toolkit bridging modern React/Next.js interfaces,
            high-concurrency Node &amp; FastAPI backends, and production AI pipelines.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 sm:p-7 backdrop-blur-md transition-colors hover:border-white/[0.18] ${category.colSpan}`}
              >
                {/* Subtle Hover Gradient */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${category.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${category.iconBg}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold text-white sm:text-xl">
                        {category.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {category.subtitle}
                    </p>
                  </div>

                  {/* Skill Pills */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors group-hover:border-white/[0.14] group-hover:bg-white/[0.06] group-hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
