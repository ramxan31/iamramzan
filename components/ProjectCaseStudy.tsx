"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Layers,
  Lock,
  Wrench,
} from "lucide-react";
import type { ProjectItem } from "@/lib/projects";

interface ProjectCaseStudyProps {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
}

export default function ProjectCaseStudy({
  project,
  prevProject,
  nextProject,
}: ProjectCaseStudyProps) {
  return (
    <article className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-cyan-500/40 hover:text-zinc-100"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-cyan-400" />
          <span>All Projects</span>
        </Link>

        {/* 1. Hero & Executive Summary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-8"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-medium ${project.accentColor}`}
            >
              {project.category}
            </span>

            {project.isClientWork && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-300">
                <Briefcase className="h-3.5 w-3.5" />
                Client Project
              </span>
            )}

            {project.isPrivateRepo && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-400">
                <Lock className="h-3.5 w-3.5" />
                Private Repository
              </span>
            )}
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-zinc-400 sm:text-xl">
            {project.subtitle}
          </p>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-300">
            {project.overview}
          </p>

          {/* Action Row */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110"
              >
                <span>Visit Live Site</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-white/[0.25]"
              >
                <Code2 className="h-4 w-4" />
                <span>GitHub Repo</span>
              </a>
            )}

            {!project.liveUrl && !project.githubUrl && (
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-zinc-900/60 px-4 py-2.5 font-mono text-xs text-zinc-400">
                <Lock className="h-3.5 w-3.5 text-zinc-500" />
                {project.isClientWork
                  ? "Confidential Client Production System"
                  : "Private Production Repository"}
              </span>
            )}
          </div>

          {/* Preview Image */}
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-zinc-950 shadow-2xl">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              unoptimized={project.image.endsWith(".svg")}
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover object-top"
            />
          </div>

          {/* Problem / Solution / Outcome Summary Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Problem
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {project.problem}
              </p>
            </div>

            <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Solution
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
                {project.solution}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Outcome
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-emerald-200">
                {project.impact}
              </p>
            </div>
          </div>
        </motion.div>

        {/* 2. Multi-Surface Architecture Breakdown */}
        <section className="mt-14 border-t border-white/[0.06] pt-12">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-cyan-400" />
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Multi-Surface Architecture
            </h2>
          </div>
          <p className="mt-2 text-sm text-zinc-400">
            How the system is structured across client interfaces, APIs, and
            background workers.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {project.architecture.map((item) => (
              <div
                key={item.surface}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6"
              >
                <div>
                  <h3 className="text-base font-bold text-white">
                    {item.surface}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {item.role}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-zinc-950/70 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Key Engineering Challenges & Solutions */}
        <section className="mt-14 border-t border-white/[0.06] pt-12">
          <div className="flex items-center gap-2.5">
            <Wrench className="h-5 w-5 text-violet-400" />
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Key Engineering Challenges &amp; Solutions
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {project.challenges.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6"
              >
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Challenge 0{idx + 1}
                </div>
                <p className="mt-2 text-sm font-medium text-white">
                  {item.challenge}
                </p>

                <div className="mt-4 flex items-start gap-2 border-t border-white/[0.06] pt-4">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {item.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Categorized Tech Stack */}
        <section className="mt-14 border-t border-white/[0.06] pt-12">
          <div className="flex items-center gap-2.5">
            <Cpu className="h-5 w-5 text-emerald-400" />
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Categorized Tech Stack
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {project.categorizedStack.map((group) => (
              <div
                key={group.group}
                className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-5"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  {group.group}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-zinc-950/70 px-2.5 py-1 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Previous / Next Project Navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-white/[0.06] pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-5 transition-all hover:border-cyan-500/30 hover:bg-zinc-900/70"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
                Previous Project
              </span>
              <div className="mt-1 text-base font-bold text-white group-hover:text-cyan-300">
                {prevProject.title}
              </div>
              <div className="text-xs text-zinc-400">{prevProject.category}</div>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-5 text-right transition-all hover:border-cyan-500/30 hover:bg-zinc-900/70 sm:justify-end"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                Next Project
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </span>
              <div className="mt-1 text-base font-bold text-white group-hover:text-cyan-300">
                {nextProject.title}
              </div>
              <div className="text-xs text-zinc-400">{nextProject.category}</div>
            </div>
          </Link>
        </nav>
      </div>
    </article>
  );
}
