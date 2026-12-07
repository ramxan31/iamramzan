import Link from "next/link";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09090b]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-sm text-zinc-400">
          <Logo size={24} />
          <span>© 2026 Ramzan (iamramzan.com). All rights reserved.</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-zinc-500">
          <Link href="/#about" className="hover:text-zinc-200 transition-colors">
            About
          </Link>
          <Link href="/#tech-stack" className="hover:text-zinc-200 transition-colors">
            Tech Stack
          </Link>
          <Link href="/#projects" className="hover:text-zinc-200 transition-colors">
            Projects
          </Link>
          <Link href="/contact" className="hover:text-zinc-200 transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
