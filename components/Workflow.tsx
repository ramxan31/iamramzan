"use client";

import { motion } from "framer-motion";
import { Compass, Code2, Rocket } from "lucide-react";

interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: typeof Compass;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Discovery & AI Feasibility",
    description:
      "Scoping system architecture, data privacy boundaries, vector indexing strategy, and LLM model selection before writing a single line of code.",
    deliverables: ["Architecture Blueprint", "Cost & Latency Model", "Data Security Plan"],
    icon: Compass,
  },
  {
    step: "02",
    title: "Rapid Full-Stack & API Development",
    description:
      "Building high-throughput FastAPI or Node.js backends, grounded RAG pipelines, and responsive Next.js frontends with real-time streaming.",
    deliverables: ["FastAPI / MERN APIs", "RAG & Agent Workflows", "Next.js TypeScript UI"],
    icon: Code2,
  },
  {
    step: "03",
    title: "Deployment, Testing & Scaling",
    description:
      "Dockerized cloud deployment, prompt & retrieval evaluation, latency optimization, and clean documentation for seamless team handoff.",
    deliverables: ["Docker + CI/CD", "Eval & Latency Tuning", "Docs & Handoff"],
    icon: Rocket,
  },
];

export default function Workflow() {
  return (
    <section id="process" className="relative py-20 sm:py-24">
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
            Engineering Workflow
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            How I Take Ideas to Production
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            A structured, transparent 3-step delivery pipeline designed for speed,
            reliability, and measurable business ROI.
          </p>
        </motion.div>

        {/* Horizontal 3-Step Timeline */}
        <div className="relative mt-14">
          {/* Connecting Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-cyan-500/40 via-violet-500/40 to-emerald-500/40"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {WORKFLOW_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.12 }}
                  className="relative flex flex-col rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 sm:p-7 backdrop-blur-md"
                >
                  {/* Step Node */}
                  <div className="flex items-center justify-between">
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/30 bg-[#09090b] text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.12)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-2xl font-bold text-white/10">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>

                  {/* Deliverables */}
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                    {item.deliverables.map((deliv) => (
                      <span
                        key={deliv}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {deliv}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
