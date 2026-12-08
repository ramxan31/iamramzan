"use client";

import { useState, useMemo } from "react";
import { Layers } from "lucide-react";
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectFilterCategory,
} from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectsCatalog() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.filterTags.includes(activeFilter));
  }, [activeFilter]);

  const getCount = (category: ProjectFilterCategory) => {
    if (category === "All") return PROJECTS.length;
    return PROJECTS.filter((p) => p.filterTags.includes(category)).length;
  };

  return (
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Complete Portfolio
            </span>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              All Production Projects
            </h1>
            <p className="mt-3 text-base text-zinc-400">
              7 real-world SaaS products and client platforms built across
              Next.js, MERN, FastAPI, Expo mobile, and Generative AI.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-400">
            <Layers className="h-3.5 w-3.5 text-cyan-400" />
            <span>
              Showing {filteredProjects.length} of {PROJECTS.length} Projects
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {PROJECT_FILTERS.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? "border-cyan-500/50 bg-cyan-500/15 text-cyan-300 shadow-sm shadow-cyan-500/10"
                    : "border-white/[0.08] bg-zinc-900/50 text-zinc-400 hover:border-white/[0.2] hover:text-zinc-200"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? "bg-cyan-500/20 text-cyan-200"
                      : "bg-white/[0.06] text-zinc-400"
                  }`}
                >
                  {getCount(category)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
