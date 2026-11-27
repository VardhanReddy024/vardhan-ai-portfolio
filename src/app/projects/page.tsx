import type { Metadata } from "next";
import React from "react";
import ProjectCard from "@/components/ProjectCard";
import { PROJECTS, PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering projects built by Vardhan Kumar Reddy RamiReddy: RiskLens AI, Forensic Lens AI, CodeAtlas AI, NeuroGenAI, and Urban Heat Mitigation Dashboard.",
  alternates: {
    canonical: `${PERSONAL_INFO.siteUrl}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <div>
      <div className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC]">
        <div className="hero-mesh pointer-events-none absolute inset-0" />
        <div className="dot-grid-masked pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
            Projects
          </span>
          <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            AI &amp; Software Engineering Projects
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Applications, fraud detection pipelines, and multi-agent tools with
            full source repositories and architecture write-ups.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
