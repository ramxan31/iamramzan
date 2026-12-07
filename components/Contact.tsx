"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  ExternalLink,
  Send,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
} from "lucide-react";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const PROJECT_TYPES = [
  "AI/RAG App",
  "MERN Full-Stack",
  "FastAPI Backend",
  "Consultation",
] as const;

type ProjectType = (typeof PROJECT_TYPES)[number];

interface FormState {
  name: string;
  email: string;
  projectType: ProjectType;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    projectType: "AI/RAG App",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [botcheck, setBotcheck] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message =
        "Please share a few details about your project (at least 15 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;
    if (botcheck) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setSubmitError(
        "Contact form is not configured yet (missing Web3Forms Access Key)."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[iamramzan] New ${form.projectType} Inquiry from ${form.name.trim()}`,
          from_name: "iamramzan Portfolio",
          replyto: form.email.trim(),
          name: form.name.trim(),
          email: form.email.trim(),
          project_type: form.projectType,
          message: form.message.trim(),
          botcheck,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        setSubmitError(
          data.message || "Unable to send your message right now. Please try again."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        "Network error while sending your message. Please check your connection or email me directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm({
      name: "",
      email: "",
      projectType: "AI/RAG App",
      message: "",
    });
    setErrors({});
    setSubmitError(null);
    setSubmitted(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ramxanchandia31@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[380px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Links & Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Let&apos;s Build Together
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to Ship Your Next AI or Full-Stack Product?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-400">
                Whether you need a production RAG system, a scalable MERN SaaS, or a
                high-speed FastAPI backend, drop me a message and I&apos;ll reply
                within 24 hours.
              </p>
            </div>

            {/* Direct Email Card */}
            <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/50 p-5 backdrop-blur-md">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Direct Email
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2.5">
                <a
                  href="mailto:ramxanchandia31@gmail.com"
                  className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-white hover:text-cyan-300 transition-colors sm:text-base"
                >
                  <Mail className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span className="truncate">ramxanchandia31@gmail.com</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:bg-white/[0.1] hover:text-white"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social / Freelance Profiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <a
                href="https://github.com/ramxan31"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-zinc-900/35 px-4 py-3.5 transition-all hover:border-cyan-500/40 hover:bg-zinc-900/70"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="h-4 w-4 text-zinc-300 group-hover:text-cyan-400 transition-colors" />
                  <span className="text-sm font-medium text-zinc-200">GitHub</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-500 group-hover:text-zinc-200" />
              </a>

              <a
                href="https://www.linkedin.com/in/devwithramzan/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-zinc-900/35 px-4 py-3.5 transition-all hover:border-cyan-500/40 hover:bg-zinc-900/70"
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="h-4 w-4 text-zinc-300 group-hover:text-cyan-400 transition-colors" />
                  <span className="text-sm font-medium text-zinc-200">LinkedIn</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-500 group-hover:text-zinc-200" />
              </a>

              <a
                href="https://www.upwork.com/freelancers/~0189ffae966a90ec8d"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-zinc-900/35 px-4 py-3.5 transition-all hover:border-emerald-500/40 hover:bg-zinc-900/70"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-4 w-4 items-center justify-center rounded font-mono text-[11px] font-bold text-emerald-400">
                    Up
                  </span>
                  <span className="text-sm font-medium text-zinc-200">Upwork</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-500 group-hover:text-zinc-200" />
              </a>

              <a
                href="https://www.fiverr.com/mramzandev"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-zinc-900/35 px-4 py-3.5 transition-all hover:border-emerald-500/40 hover:bg-zinc-900/70"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-4 w-4 items-center justify-center rounded font-mono text-[11px] font-bold text-emerald-400">
                    Fi
                  </span>
                  <span className="text-sm font-medium text-zinc-200">Fiverr</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-500 group-hover:text-zinc-200" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Lead Capture Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/50 p-6 sm:p-8 backdrop-blur-xl shadow-2xl shadow-black/40">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="mt-5 text-2xl font-bold text-white">
                      Inquiry Received!
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                      Thanks <span className="text-zinc-200 font-medium">{form.name}</span>.
                      Your <span className="text-cyan-300">{form.projectType}</span> brief
                      is logged. I&apos;ll review your requirements and reach out to{" "}
                      <span className="text-zinc-200">{form.email}</span> shortly.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 rounded-xl border border-white/[0.12] bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:bg-white/[0.1]"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    {/* Silent Honeypot for Bot Filtering */}
                    <input
                      type="checkbox"
                      name="botcheck"
                      checked={botcheck}
                      onChange={(e) => setBotcheck(e.target.checked)}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                    />

                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-xs leading-relaxed text-rose-200"
                      >
                        <div className="flex items-start gap-2.5">
                          <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                          <div className="space-y-1">
                            <p>{submitError}</p>
                            <p className="text-zinc-300">
                              Or email directly at{" "}
                              <a
                                href="mailto:ramxanchandia31@gmail.com"
                                className="font-medium text-cyan-300 underline underline-offset-2 hover:text-cyan-200"
                              >
                                ramxanchandia31@gmail.com
                              </a>
                              .
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs font-medium uppercase tracking-wider text-zinc-400"
                        >
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="Alex Morgan"
                          className={`mt-2 w-full rounded-xl border bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-cyan-400 ${
                            errors.name ? "border-rose-500/70" : "border-white/[0.1]"
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-medium uppercase tracking-wider text-zinc-400"
                        >
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="alex@company.com"
                          className={`mt-2 w-full rounded-xl border bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-cyan-400 ${
                            errors.email ? "border-rose-500/70" : "border-white/[0.1]"
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Project Type Dropdown */}
                    <div>
                      <label
                        htmlFor="projectType"
                        className="block text-xs font-medium uppercase tracking-wider text-zinc-400"
                      >
                        Project Type
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={form.projectType}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            projectType: e.target.value as ProjectType,
                          })
                        }
                        className="mt-2 w-full rounded-xl border border-white/[0.1] bg-zinc-950/80 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-cyan-400"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-zinc-950">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-medium uppercase tracking-wider text-zinc-400"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Tell me about your goals, timeline, and current tech stack..."
                        className={`mt-2 w-full resize-none rounded-xl border bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-cyan-400 ${
                          errors.message ? "border-rose-500/70" : "border-white/[0.1]"
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-cyan-500/20 transition-all hover:shadow-cyan-500/35 hover:brightness-110 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <Send className="h-4 w-4" />
                      <span>
                        {isSubmitting ? "Sending Inquiry..." : "Send Project Inquiry"}
                      </span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
