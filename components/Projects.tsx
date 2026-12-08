"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import { FEATURED_PROJECTS, PROJECTS } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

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
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Featured Case Studies
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Production AI &amp; Full-Stack Projects
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Real-world SaaS products and client platforms built across Next.js,
              MERN, FastAPI, Expo mobile, and Generative AI pipelines.
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 font-mono text-xs text-zinc-200 transition-all hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-300"
          >
            <Layers className="h-3.5 w-3.5 text-cyan-400" />
            <span>View All {PROJECTS.length} Projects</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        {/* Featured Projects Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-zinc-900/60 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-300"
          >
            <span>Explore All {PROJECTS.length} Projects &amp; Filter by Domain</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
