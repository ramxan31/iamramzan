import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact | Ramzan (iamramzan.com)",
  description:
    "Get in touch with Ramzan for Full-Stack MERN, FastAPI, LLM, and RAG pipeline projects or technical consultations.",
};

export default function ContactPage() {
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
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
