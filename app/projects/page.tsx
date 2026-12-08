import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProjectsCatalog from "@/components/ProjectsCatalog";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Projects | Ramzan (iamramzan.com)",
  description:
    "Explore 7 production AI, SaaS, Healthcare, and Client projects built by Ramzan — including CoatSync, Teleprac, SSHI, Sabaqly, DawaSphere, Chasezy, and DarMedicare.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#09090b] text-zinc-100">
      <Navbar />
      <main className="flex-1 bg-grid-pattern">
        <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-cyan-500/40 hover:text-zinc-100"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-cyan-400" />
            <span>Back to Home</span>
          </Link>
        </div>
        <ProjectsCatalog />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
