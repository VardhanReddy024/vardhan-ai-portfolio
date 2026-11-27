import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Github, ExternalLink, ArrowLeft } from "lucide-react";
import { PROJECTS, PERSONAL_INFO } from "@/data/portfolioData";
import { ProjectJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Forensic Lens AI — Case Study",
  description:
    "Case study of Forensic Lens AI: OCR, EXIF metadata checks, Gemini Vision, logged agent tool calls, and React Flow entity graphs.",
  alternates: {
    canonical: `${PERSONAL_INFO.siteUrl}/projects/forensic-lens-ai`,
  },
};

export default function ForensicLensAiPage() {
  const project = PROJECTS.find((p) => p.slug === "forensic-lens-ai");
  if (!project) notFound();

  const tools = [
    {
      name: "1. OCR Extractor",
      detail:
        "Reads text from payment receipts, scanned PDFs, and chat screenshots.",
    },
    {
      name: "2. EXIF Metadata Parser",
      detail:
        "Checks device tags, timestamps, software fields, and GPS metadata for edits.",
    },
    {
      name: "3. Gemini Vision Analyzer",
      detail:
        "Classifies visual scenes and inspects uploaded images for tampering indicators.",
    },
    {
      name: "4. Entity Extractor",
      detail:
        "Pulls phone numbers, emails, bank accounts, UPI IDs, and monetary amounts.",
    },
    {
      name: "5. Cross-File Correlator",
      detail:
        "Matches shared identifiers across separate evidence files to uncover common accounts.",
    },
    {
      name: "6. Timeline Builder",
      detail:
        "Orders events chronologically across mixed screenshots and transaction documents.",
    },
    {
      name: "7. React Flow Graph",
      detail:
        "Renders an interactive node-and-edge graph connecting suspects, UPI IDs, and devices.",
    },
    {
      name: "8. PDF Report Export",
      detail:
        "Packages extracted entities, timelines, and case summaries into an exportable PDF.",
    },
  ];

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

        {/* Toolbox */}
        <section
          aria-labelledby="agent-tools-title"
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-enterprise space-y-5"
        >
          <div>
            <h2
              id="agent-tools-title"
              className="text-xl font-bold tracking-tight text-[#0F172A]"
            >
              Analysis Toolbox
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              The agent inspects uploaded artifacts and selects the relevant
              analysis tools automatically:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1"
              >
                <span className="font-mono text-xs font-medium text-teal-700">
                  {tool.name}
                </span>
                <p className="text-xs leading-relaxed text-slate-600">
                  {tool.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Reasoning Trace */}
        <section
          aria-labelledby="trace-title"
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-enterprise space-y-4"
        >
          <h2
            id="trace-title"
            className="text-xl font-bold tracking-tight text-[#0F172A]"
          >
            Logged Reasoning Steps
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            Every tool invocation and observation is recorded in sequence so
            investigators can trace how conclusions were reached.
          </p>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 font-mono text-xs space-y-2 text-slate-600 overflow-x-auto">
            <p className="font-semibold text-[#0F172A]">
              Example Execution Trace
            </p>
            <p>
              <span className="text-blue-700">[THOUGHT]</span> Artifact #1 is an
              image screenshot of a bank transfer. Run EXIF check and OCR.
            </p>
            <p>
              <span className="text-[#0F172A] font-medium">[TOOL_CALL]</span>{" "}
              execute_exif_parser(file_id=&quot;artifact_01.png&quot;)
            </p>
            <p>
              <span className="text-slate-500">[OBSERVATION]</span> Software tag
              contains &apos;Adobe Photoshop&apos;. Flagged possible edit.
            </p>
            <p>
              <span className="text-[#0F172A] font-medium">[TOOL_CALL]</span>{" "}
              execute_ocr_extractor(file_id=&quot;artifact_01.png&quot;)
            </p>
            <p>
              <span className="text-slate-500">[OBSERVATION]</span> Extracted UPI
              ID matching transfer record in Artifact #3.
            </p>
            <p>
              <span className="text-teal-700">[LINK]</span> Connected Suspect #1
              and Receiver Account in entity graph.
            </p>
          </div>
        </section>

        {/* Decisions & Challenges */}
        <section aria-labelledby="decisions-title" className="space-y-4">
          <h2
            id="decisions-title"
            className="text-xl font-bold tracking-tight text-[#0F172A]"
          >
            Key Engineering Decisions
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
                <p className="border-l-2 border-teal-600 pl-3 text-xs leading-relaxed text-slate-600">
                  Solution: {item.solution}
                </p>
              </div>
            ))}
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
          <Link
            href="/projects/risklens-ai"
            className="text-slate-600 hover:text-[#0F172A]"
          >
            ← Previous: RiskLens AI
          </Link>
          <Link
            href="/projects/codeatlas-ai"
            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            Next: CodeAtlas AI →
          </Link>
        </div>
      </div>
    </article>
  );
}
