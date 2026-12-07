import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ramzan (iamramzan.com) | Full-Stack MERN & AI Engineer",
  description:
    "Full-Stack MERN & AI Solutions Architect specializing in production-ready LLMs, RAG pipelines, autonomous AI agents, FastAPI backends, and scalable Next.js applications.",
  keywords: [
    "Ramzan",
    "iamramzan",
    "Full-Stack Engineer",
    "AI Engineer",
    "MERN Stack",
    "Next.js",
    "FastAPI",
    "RAG Pipelines",
    "LangChain",
    "LLM Integration",
  ],
  openGraph: {
    title: "Ramzan | Full-Stack MERN & AI Solutions Architect",
    description:
      "Building intelligent web apps & production-ready AI systems with Next.js, MERN, FastAPI, and custom RAG/LLM workflows.",
    url: "https://iamramzan.com",
    siteName: "iamramzan.com",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#09090b] text-zinc-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
