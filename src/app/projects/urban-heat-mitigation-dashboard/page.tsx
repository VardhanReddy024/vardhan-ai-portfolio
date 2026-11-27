import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Github, ArrowLeft } from "lucide-react";
import { PROJECTS, PERSONAL_INFO } from "@/data/portfolioData";
import { ProjectJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Urban Heat Mitigation Dashboard — Case Study",
  description:
    "Case study of Urban Heat Mitigation Dashboard: geospatial surface temperature analysis and cooling scenario modeling.",
  alternates: {
    canonical: `${PERSONAL_INFO.siteUrl}/projects/urban-heat-mitigation-dashboard`,
  },
};

export default function UrbanHeatDashboardPage() {
  const project = PROJECTS.find(
    (p) => p.slug === "urban-heat-mitigation-dashboard"
  );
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
            <span className="rounded-full border border-teal-200/70 bg-teal-50 px-2.5 py-0.5 font-mono text-xs font-medium text-teal-700">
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

        {/* Analytical Pipeline */}
        <section
          aria-labelledby="solution-title"
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-enterprise space-y-5"
        >
          <h2
            id="solution-title"
            className="text-xl font-bold tracking-tight text-[#0F172A]"
          >
            Modeling &amp; Pipeline
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            {project.solution}
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1">
              <span className="font-mono text-xs font-medium text-teal-700">
                1. Spatial Grid Aggregation
              </span>
              <p className="text-xs leading-relaxed text-slate-600">
                Normalizes uneven sensor and geographic temperature readings
                into grid cells.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1">
              <span className="font-mono text-xs font-medium text-teal-700">
                2. Regression Modeling
              </span>
              <p className="text-xs leading-relaxed text-slate-600">
                Correlates building density, surface albedo, and canopy cover
                with heat anomalies.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1">
              <span className="font-mono text-xs font-medium text-teal-700">
                3. Scenario Comparison
              </span>
              <p className="text-xs leading-relaxed text-slate-600">
                Estimates temperature reduction from green cover and reflective
                roof changes.
              </p>
            </div>
          </div>
        </section>

        {/* Results */}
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

        {/* Footer Navigation */}
        <div className="border-t border-slate-200 pt-6 flex justify-between items-center text-sm">
          <Link href="/projects" className="text-slate-600 hover:text-[#0F172A]">
            ← All projects
          </Link>
          <Link
            href="/projects/risklens-ai"
            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            Flagship: RiskLens AI →
          </Link>
        </div>
      </div>
    </article>
  );
}
