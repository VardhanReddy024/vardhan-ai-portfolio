import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Github, ExternalLink, ArrowLeft, CheckCircle2 } from "lucide-react";
import { PROJECTS, PERSONAL_INFO } from "@/data/portfolioData";
import { ProjectJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "RiskLens AI — Case Study",
  description:
    "Case study of RiskLens AI: Razorpay HMAC webhook verification, PostgreSQL idempotency locks, Scikit-learn fraud scoring, and Gemini investigation summaries.",
  alternates: {
    canonical: `${PERSONAL_INFO.siteUrl}/projects/risklens-ai`,
  },
};

export default function RiskLensAiPage() {
  const project = PROJECTS.find((p) => p.slug === "risklens-ai");
  if (!project) notFound();

  return (
    <article>
      <ProjectJsonLd project={project} />

      {/* Header Band */}
      <div className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC]">
        <div className="hero-mesh pointer-events-none absolute inset-0" />
        <div className="dot-grid-masked pointer-events-none absolute inset-0 opacity-25" />
        <header className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-5">
          <Link
            href="/projects"
            className="inline-flex items-center space-x-1.5 text-xs font-medium text-slate-600 hover:text-[#0F172A] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-medium text-blue-700">
              {project.badge}
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-xs text-slate-600">
              {project.category}
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            {project.title}
          </h1>

          <p className="text-base font-medium text-blue-600 sm:text-lg">
            {project.subtitle}
          </p>

          <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {project.valueProposition}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-medium text-white shadow-sm shadow-slate-900/15 transition-colors hover:bg-blue-600"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-[#0F172A] shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              <Github className="h-4 w-4 text-slate-600" />
              <span>View Source</span>
            </a>
          </div>
        </header>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        {/* Tech Stack */}
        <section
          aria-labelledby="tech-stack-title"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-enterprise"
        >
          <h2
            id="tech-stack-title"
            className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Tech Stack
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Problem & Why It Matters */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-enterprise space-y-2">
            <h2 className="text-sm font-semibold text-[#0F172A]">
              The Problem
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {project.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-enterprise space-y-2">
            <h2 className="text-sm font-semibold text-[#0F172A]">
              Why It Matters
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {project.whyItMatters}
            </p>
          </div>
        </section>

        {/* Pipeline */}
        <section
          aria-labelledby="solution-title"
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-enterprise space-y-5"
        >
          <h2
            id="solution-title"
            className="text-xl font-bold tracking-tight text-[#0F172A]"
          >
            Architecture &amp; Pipeline
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            {project.solution}
          </p>

          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
              <span className="font-mono text-xs font-medium text-blue-700">
                01. Ingestion
              </span>
              <p className="text-sm font-semibold text-[#0F172A]">
                Webhook Verification
              </p>
              <p className="text-xs leading-relaxed text-slate-600">
                Verifies Razorpay payment.captured webhooks using HMAC-SHA256
                (timingSafeEqual).
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
              <span className="font-mono text-xs font-medium text-blue-700">
                02. Ledger
              </span>
              <p className="text-sm font-semibold text-[#0F172A]">
                Idempotent Lock
              </p>
              <p className="text-xs leading-relaxed text-slate-600">
                Locks and deduplicates events in PostgreSQL so each transaction
                is recorded once.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
              <span className="font-mono text-xs font-medium text-blue-700">
                03. Scoring
              </span>
              <p className="text-sm font-semibold text-[#0F172A]">
                Tabular ML Model
              </p>
              <p className="text-xs leading-relaxed text-slate-600">
                Runs an 8-feature classifier to score transactions (0–100) into
                ALLOW, REVIEW, or BLOCK.
              </p>
            </div>

            <div className="rounded-xl border border-blue-200/70 bg-blue-50/40 p-4 space-y-1.5">
              <span className="font-mono text-xs font-medium text-blue-700">
                04. Review
              </span>
              <p className="text-sm font-semibold text-[#0F172A]">
                Gemini Summary
              </p>
              <p className="text-xs leading-relaxed text-slate-600">
                Triggers Gemini on flagged payments to explain exact risk
                triggers for manual review.
              </p>
            </div>
          </div>
        </section>

        {/* AI Architecture */}
        <section
          aria-labelledby="ml-engine-title"
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-enterprise space-y-4"
        >
          <h2
            id="ml-engine-title"
            className="text-xl font-bold tracking-tight text-[#0F172A]"
          >
            {project.aiArchitecture.title}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            {project.aiArchitecture.description}
          </p>

          <div className="space-y-2.5 pt-2">
            {project.aiArchitecture.components.map((comp, idx) => (
              <div
                key={idx}
                className="flex items-start space-x-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-sm text-slate-600"
              >
                <CheckCircle2 className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{comp}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Key Decisions */}
        <section aria-labelledby="decisions-title" className="space-y-4">
          <h2
            id="decisions-title"
            className="text-xl font-bold tracking-tight text-[#0F172A]"
          >
            Key Engineering Decisions
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {project.keyDecisions.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-enterprise space-y-2"
              >
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  {item.decision}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  {item.rationale}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Challenges */}
        <section aria-labelledby="challenges-title" className="space-y-4">
          <h2
            id="challenges-title"
            className="text-xl font-bold tracking-tight text-[#0F172A]"
          >
            Challenges &amp; Solutions
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {project.challenges.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-enterprise space-y-2.5"
              >
                <p className="text-xs font-semibold text-[#0F172A]">
                  Challenge: {item.challenge}
                </p>
                <p className="border-l-2 border-blue-600 pl-3 text-xs leading-relaxed text-slate-600">
                  Solution: {item.solution}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Results & Roadmap */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section
            aria-labelledby="results-title"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-enterprise space-y-3"
          >
            <h2
              id="results-title"
              className="text-base font-semibold text-[#0F172A]"
            >
              Results
            </h2>
            <ul className="space-y-2 text-sm text-slate-600">
              {project.results.map((res, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-600" />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="future-title"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-enterprise space-y-3"
          >
            <h2
              id="future-title"
              className="text-base font-semibold text-[#0F172A]"
            >
              Planned Improvements
            </h2>
            <ul className="space-y-2 text-sm text-slate-600">
              {project.futureImprovements.map((imp, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-slate-400" />
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Footer Navigation */}
        <div className="border-t border-slate-200 pt-6 flex justify-between items-center text-sm">
          <Link href="/projects" className="text-slate-600 hover:text-[#0F172A]">
            ← All projects
          </Link>
          <Link
            href="/projects/forensic-lens-ai"
            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            Next: Forensic Lens AI →
          </Link>
        </div>
      </div>
    </article>
  );
}
