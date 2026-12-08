"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Code2,
  Lock,
  Briefcase,
  MapPin,
  Stethoscope,
  BookOpen,
  GraduationCap,
  Pill,
  Bot,
  ShoppingBag,
} from "lucide-react";
import type { ProjectItem, ProjectIconKey } from "@/lib/projects";

const ICON_MAP: Record<ProjectIconKey, typeof MapPin> = {
  "map-pin": MapPin,
  stethoscope: Stethoscope,
  "book-open": BookOpen,
  "graduation-cap": GraduationCap,
  pill: Pill,
  bot: Bot,
  "shopping-bag": ShoppingBag,
};

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const Icon = ICON_MAP[project.icon];
  const caseStudyHref = `/projects/${project.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.32) }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/40 backdrop-blur-md transition-all duration-300 hover:border-cyan-500/30 hover:bg-zinc-900/60"
    >
      <div>
        {/* Visual Preview / Screenshot */}
        <Link
          href={caseStudyHref}
          className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06] bg-zinc-950"
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            unoptimized={project.image.endsWith(".svg")}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />

          {/* Top-left preview status pill */}
          <div className="absolute left-3 top-3 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-zinc-950/80 px-2.5 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur-md">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  project.isLiveScreenshot ? "bg-emerald-400" : "bg-cyan-400"
                }`}
              />
              {project.isLiveScreenshot ? "Live Capture" : "Architecture Preview"}
            </span>
          </div>

          {/* Top-right index */}
          <span className="absolute right-3 top-3 rounded-full border border-white/[0.1] bg-zinc-950/80 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400 backdrop-blur-md">
            0{index + 1}
          </span>
        </Link>

        {/* Card Body */}
        <div className="p-6 sm:p-7">
          {/* Category + Private/Client Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${project.accentColor}`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{project.category}</span>
            </div>

            {project.isClientWork && (
              <span className="inline-flex items-center gap-1 rounded-lg border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] text-amber-300">
                <Briefcase className="h-3 w-3" />
                Client Project
              </span>
            )}

            {project.isPrivateRepo && (
              <span className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                <Lock className="h-3 w-3" />
                Private
              </span>
            )}
          </div>

          {/* Title & Subtitle */}
          <h3 className="mt-4 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-cyan-300 sm:text-2xl">
            <Link href={caseStudyHref} className="hover:underline underline-offset-4">
              {project.title}
            </Link>
          </h3>
          <p className="mt-1 text-xs font-medium text-zinc-400">
            {project.subtitle}
          </p>

          {/* Problem / Solution Mini Case Study */}
          <div className="mt-4 space-y-2.5 text-sm leading-relaxed">
            <p className="text-zinc-400">
              <span className="mr-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
                Problem:
              </span>
              {project.problem}
            </p>
            <p className="text-zinc-300">
              <span className="mr-2 font-mono text-xs uppercase tracking-wider text-cyan-400/90">
                Solution:
              </span>
              {project.solution}
            </p>
          </div>

          {/* Impact Highlight */}
          <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 font-mono text-xs text-emerald-300">
            <span className="mr-1.5 text-zinc-500">Outcome:</span>
            {project.impact}
          </div>
        </div>
      </div>

      {/* Bottom: Tech Pills + Action Buttons */}
      <div className="mx-6 mb-6 space-y-5 border-t border-white/[0.06] pt-5 sm:mx-7 sm:mb-7">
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
          <Link
            href={caseStudyHref}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.08] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-cyan-500 hover:text-zinc-950"
          >
            <span>Read Case Study</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-transparent px-4 py-2 text-xs font-semibold text-zinc-200 transition-all hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-300"
            >
              <span>Visit Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-transparent px-4 py-2 text-xs font-semibold text-zinc-300 transition-all hover:border-white/[0.25] hover:bg-white/[0.04] hover:text-white"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>GitHub Repo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
