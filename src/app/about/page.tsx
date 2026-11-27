import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FileDown, ArrowRight, GraduationCap, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background and engineering approach of Vardhan Kumar Reddy RamiReddy — final-year B.Tech AI & Data Science undergraduate.",
  alternates: {
    canonical: `${PERSONAL_INFO.siteUrl}/about`,
  },
};

export default function AboutPage() {
  return (
    <div>
      {/* Header Band */}
      <div className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC]">
        <div className="hero-mesh pointer-events-none absolute inset-0" />
        <div className="dot-grid-masked pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
            About
          </span>
          <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            About Me
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            {PERSONAL_INFO.fullName} • {PERSONAL_INFO.primaryRole}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-enterprise space-y-5 text-sm leading-relaxed text-slate-600 sm:text-base">
            <p>
              I&apos;m a final-year B.Tech Artificial Intelligence &amp; Data
              Science undergraduate preparing for{" "}
              <strong className="font-semibold text-[#0F172A]">
                AI Engineer
              </strong>
              ,{" "}
              <strong className="font-semibold text-[#0F172A]">
                ML Engineer
              </strong>
              , and{" "}
              <strong className="font-semibold text-[#0F172A]">
                Software Engineering
              </strong>{" "}
              roles. My focus is on turning LLM reasoning and machine learning
              models into reliable backend systems.
            </p>

            <p>
              Rather than stopping at standalone notebooks or thin API
              wrappers, I build full-stack applications around the
              models—covering webhook signature checks, idempotent database
              writes, logged agent tool calls, and clear user interfaces.
            </p>

            <p>
              Projects like{" "}
              <strong className="font-semibold text-[#0F172A]">
                RiskLens AI
              </strong>{" "}
              (payment fraud scoring and investigation),{" "}
              <strong className="font-semibold text-[#0F172A]">
                Forensic Lens AI
              </strong>{" "}
              (digital evidence analysis), and{" "}
              <strong className="font-semibold text-[#0F172A]">
                CodeAtlas AI
              </strong>{" "}
              (multi-agent codebase auditing) reflect how I combine
              deterministic backend code with targeted AI workflows.
            </p>

            <div className="pt-2">
              <a
                href={PERSONAL_INFO.resumeUrl}
                download
                className="inline-flex items-center space-x-2 rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-slate-900/15 transition-colors hover:bg-blue-600"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Layered Portrait Sidebar */}
          <div className="md:col-span-4 space-y-5">
            <div className="relative w-full max-w-[280px]">
              <div className="pointer-events-none absolute -inset-2.5 -rotate-2 rounded-2xl border border-blue-200/50 bg-gradient-to-tr from-blue-100/80 via-indigo-50/70 to-teal-50/70" />
              <div className="relative rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-100 to-blue-50/70 p-2 shadow-md">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-white">
                  <Image
                    src="/profile.png"
                    alt={PERSONAL_INFO.fullName}
                    fill
                    sizes="(max-width: 768px) 270px, 270px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="max-w-[280px] space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600 shadow-enterprise">
              <div className="flex items-center space-x-2.5">
                <GraduationCap className="h-4 w-4 text-blue-600 flex-shrink-0" />
                <span>B.Tech AI &amp; Data Science (2027)</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <MapPin className="h-4 w-4 text-teal-600 flex-shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Engineering Principles */}
        <section aria-labelledby="principles-title" className="space-y-5">
          <h2
            id="principles-title"
            className="text-xl font-bold tracking-tight text-[#0F172A]"
          >
            Engineering Principles
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-enterprise space-y-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-enterprise-hover">
              <span className="inline-flex rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                01. Deterministic first
              </span>
              <p className="pt-1 text-sm leading-relaxed text-slate-600">
                Use standard code, rules, or fast tabular ML wherever an LLM
                isn&apos;t needed. Reserve LLM calls for unstructured inputs and
                explanations.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-enterprise space-y-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-enterprise-hover">
              <span className="inline-flex rounded-full border border-teal-200/70 bg-teal-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-700">
                02. Inspectable traces
              </span>
              <p className="pt-1 text-sm leading-relaxed text-slate-600">
                Log tool calls, inputs, and retrieved sources so users can see
                why an agent reached a conclusion instead of guessing.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-enterprise space-y-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-enterprise-hover">
              <span className="inline-flex rounded-full border border-indigo-200/70 bg-indigo-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-700">
                03. End-to-end ownership
              </span>
              <p className="pt-1 text-sm leading-relaxed text-slate-600">
                An AI feature only works as well as its input validation,
                database locks, authentication, and frontend clarity.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Links */}
        <div className="border-t border-slate-200 pt-6 flex flex-wrap justify-between items-center gap-4 text-sm">
          <Link
            href="/projects"
            className="inline-flex items-center space-x-1 font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            <span>Explore projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/experience"
            className="text-slate-600 hover:text-[#0F172A] transition-colors"
          >
            View experience &amp; honors →
          </Link>
        </div>
      </div>
    </div>
  );
}
