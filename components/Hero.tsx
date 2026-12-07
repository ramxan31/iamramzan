"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Cpu,
  Database,
  Server,
  Sparkles,
  User,
  Monitor,
  CheckCircle2,
} from "lucide-react";

interface PipelineNode {
  id: string;
  label: string;
  sublabel: string;
  icon: typeof User;
  metric: string;
  codeLine: string;
}

const PIPELINE_NODES: PipelineNode[] = [
  {
    id: "query",
    label: "User Query",
    sublabel: "Client Prompt",
    icon: User,
    metric: "POST /api/v1/rag/ask",
    codeLine: 'query: "Summarize Q4 Enterprise SLA & churn risks"',
  },
  {
    id: "fastapi",
    label: "FastAPI",
    sublabel: "Async Gateway",
    icon: Server,
    metric: "14ms auth + embed",
    codeLine: "await embedder.aembed_query(payload.query)",
  },
  {
    id: "vectordb",
    label: "Vector DB (RAG)",
    sublabel: "Pinecone / pgvector",
    icon: Database,
    metric: "top_k=5 • 0.94 sim",
    codeLine: "matches = index.query(vector=vec, top_k=5)",
  },
  {
    id: "llm",
    label: "LLM",
    sublabel: "Grounded Synthesis",
    icon: Cpu,
    metric: "Streaming • 48 tok/s",
    codeLine: "async for chunk in llm.astream(rag_prompt):",
  },
  {
    id: "nextjs",
    label: "Next.js UI",
    sublabel: "Citation Stream",
    icon: Monitor,
    metric: "200 OK • SSE",
    codeLine: "renderStreamWithCitations(chunks, sources)",
  },
];

const SAMPLE_PROMPTS = [
  "Summarize Q4 SLA risks",
  "Audit FastAPI latency",
  "Extract contract terms",
];

export default function Hero() {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedPromptIdx, setSelectedPromptIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PIPELINE_NODES.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const currentNode = PIPELINE_NODES[activeStep];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-grid-pattern pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
    >
      {/* Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-1/4 h-[420px] w-[420px] translate-x-1/3 rounded-full bg-violet-600/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/[0.08] px-3.5 py-1.5 text-xs font-medium tracking-wide text-cyan-300">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>Full-Stack MERN &amp; AI Solutions Architect</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              Building{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                Intelligent Web Apps
              </span>{" "}
              &amp; Production-Ready AI Systems.
            </h1>

            {/* Subheadline */}
            <p className="max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Hi, I&apos;m <span className="font-semibold text-zinc-200">Ramzan</span>. I
              engineer scalable full-stack applications with the{" "}
              <span className="text-zinc-200">MERN stack</span> and{" "}
              <span className="text-zinc-200">FastAPI</span>, integrating custom LLMs,
              RAG pipelines, and autonomous AI workflows that solve real business
              problems.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-cyan-500/20 transition-all hover:shadow-cyan-500/35 hover:brightness-110 active:scale-[0.98]"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-all hover:border-cyan-500/40 hover:bg-white/[0.07] active:scale-[0.98]"
              >
                <Calendar className="h-4 w-4 text-cyan-400" />
                <span>Book a Discovery Call</span>
              </Link>
            </div>

            {/* Quick Proof Metrics */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 border-t border-white/[0.08] pt-6 max-w-lg">
              <div>
                <p className="font-mono text-base font-semibold text-white sm:text-xl">
                  MERN + AI
                </p>
                <p className="text-[11px] sm:text-xs text-zinc-500">End-to-End Stack</p>
              </div>
              <div>
                <p className="font-mono text-base font-semibold text-cyan-400 sm:text-xl">
                  &lt; 250ms
                </p>
                <p className="text-[11px] sm:text-xs text-zinc-500">RAG Retrieval Latency</p>
              </div>
              <div>
                <p className="font-mono text-base font-semibold text-violet-400 sm:text-xl">
                  100%
                </p>
                <p className="text-[11px] sm:text-xs text-zinc-500">Production-Ready Code</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive AI-Node Architecture & Live Terminal Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl border border-white/[0.1] bg-zinc-950/80 p-4 sm:p-6 shadow-2xl shadow-black/60 backdrop-blur-xl">
              {/* Top Window Chrome */}
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500/80" />
                  <span className="ml-1 truncate font-mono text-xs text-zinc-400">
                    rag-pipeline.architecture.ts
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-cyan-500/20 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] text-cyan-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  LIVE FLOW
                </span>
              </div>

              {/* Interactive Sample Query Selector */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Simulate:
                </span>
                {SAMPLE_PROMPTS.map((prompt, idx) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => {
                      setSelectedPromptIdx(idx);
                      setActiveStep(0);
                    }}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-all ${
                      selectedPromptIdx === idx
                        ? "border border-cyan-500/40 bg-cyan-500/15 text-cyan-300"
                        : "border border-white/[0.06] bg-white/[0.02] text-zinc-400 hover:border-white/[0.15] hover:text-zinc-200"
                    }`}
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* 5-Node Live Architecture Flow */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-5 sm:gap-2">
                {PIPELINE_NODES.map((node, index) => {
                  const Icon = node.icon;
                  const isActive = index === activeStep;
                  const isPassed = index < activeStep;

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveStep(index)}
                      className={`group relative flex sm:flex-col items-center sm:justify-center gap-3 sm:gap-2 rounded-xl border p-3 text-left sm:text-center transition-all duration-300 ${
                        isActive
                          ? "border-cyan-400/60 bg-gradient-to-b from-cyan-500/15 to-violet-500/10 shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                          : isPassed
                            ? "border-emerald-500/30 bg-emerald-500/[0.04]"
                            : "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.15]"
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isActive
                            ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-300"
                            : isPassed
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                              : "border-white/[0.08] bg-white/[0.03] text-zinc-400"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>

                      <div className="min-w-0 flex-1 sm:flex-initial">
                        <p
                          className={`text-xs font-semibold truncate ${
                            isActive ? "text-white" : "text-zinc-300"
                          }`}
                        >
                          {node.label}
                        </p>
                        <p className="text-[10px] text-zinc-500 truncate">
                          {node.sublabel}
                        </p>
                      </div>

                      {/* Connector Arrow on Desktop */}
                      {index < PIPELINE_NODES.length - 1 && (
                        <span
                          aria-hidden="true"
                          className={`hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 font-mono text-xs ${
                            isPassed || isActive ? "text-cyan-400" : "text-zinc-600"
                          }`}
                        >
                          →
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Active Node Telemetry & Code Execution Preview */}
              <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#060608] p-4 font-mono text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-2.5">
                  <span className="flex items-center gap-1.5 text-cyan-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Stage {activeStep + 1}/5: {currentNode.label}
                  </span>
                  <span className="rounded bg-violet-500/15 px-2 py-0.5 text-[11px] text-violet-300">
                    {currentNode.metric}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 text-zinc-300">
                  <div className="flex items-start gap-2">
                    <span className="select-none text-zinc-600">$</span>
                    <span className="text-zinc-400">
                      prompt=&quot;{SAMPLE_PROMPTS[selectedPromptIdx]}&quot;
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="select-none text-cyan-500">&gt;</span>
                    <span className="text-emerald-300 break-all">
                      {currentNode.codeLine}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
