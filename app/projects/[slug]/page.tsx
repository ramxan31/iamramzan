import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import { PROJECTS, getProjectBySlug } from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Ramzan (iamramzan.com)",
    };
  }

  return {
    title: `${project.title} Case Study | Ramzan (iamramzan.com)`,
    description: `${project.subtitle} — ${project.impact}`,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);

  if (idx === -1) {
    notFound();
  }

  const project = PROJECTS[idx];
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen flex flex-col bg-[#09090b] text-zinc-100">
      <Navbar />
      <main className="flex-1 bg-grid-pattern">
        <ProjectCaseStudy
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
