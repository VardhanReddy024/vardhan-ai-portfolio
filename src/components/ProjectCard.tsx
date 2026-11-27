import React from "react";
import Link from "next/link";
import {
  Github,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  Bot,
  GitBranch,
  FileSearch,
  BarChart3,
} from "lucide-react";
import { Project } from "@/data/portfolioData";

const DOMAIN_META: Record<
  string,
  {
    label: string;
    stripeClass: string;
    pillClass: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  "risklens-ai": {
    label: "FinTech Fraud Engine",
    stripeClass: "bg-gradient-to-r from-blue-600 to-indigo-600",
    pillClass: "bg-blue-50 text-blue-700 border-blue-200/70",
    Icon: ShieldCheck,
  },
  "forensic-lens-ai": {
    label: "AI Agents",
    stripeClass: "bg-gradient-to-r from-teal-600 to-cyan-500",
    pillClass: "bg-teal-50 text-teal-700 border-teal-200/70",
    Icon: Bot,
  },
  "codeatlas-ai": {
    label: "Multi-Agent System",
    stripeClass: "bg-gradient-to-r from-indigo-600 to-blue-500",
    pillClass: "bg-indigo-50 text-indigo-700 border-indigo-200/70",
    Icon: GitBranch,
  },
  neurogenai: {
    label: "Document RAG",
    stripeClass: "bg-gradient-to-r from-blue-600 to-teal-500",
    pillClass: "bg-blue-50 text-blue-700 border-blue-200/70",
    Icon: FileSearch,
  },
  "urban-heat-mitigation-dashboard": {
    label: "Geospatial Analytics",
    stripeClass: "bg-gradient-to-r from-slate-700 to-teal-600",
    pillClass: "bg-slate-100 text-slate-700 border-slate-200",
    Icon: BarChart3,
  },
};

export default function ProjectCard({ project }: { project: Project }) {
  const domain = DOMAIN_META[project.id] || {
    label: project.badge,
    stripeClass: "bg-gradient-to-r from-blue-600 to-teal-500",
    pillClass: "bg-blue-50 text-blue-700 border-blue-200/70",
    Icon: ShieldCheck,
  };
  const DomainIcon = domain.Icon;

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-enterprise transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-enterprise-hover">
      {/* Top Domain Accent Stripe */}
      <div className={`h-1 w-full ${domain.stripeClass}`} />

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          {/* Top Meta Bar */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center space-x-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${domain.pillClass}`}
            >
              <DomainIcon className="h-3.5 w-3.5" />
              <span>{domain.label}</span>
            </span>

            <div className="flex items-center space-x-1">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0F172A]"
                  aria-label={`${project.title} GitHub repository`}
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-blue-600"
                  aria-label={`${project.title} live demo`}
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Title & Subtitle */}
          <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#0F172A]">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors group-hover:text-blue-600"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm font-medium text-blue-600">
            {project.subtitle}
          </p>

          {/* Description */}
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {project.description}
          </p>

          {/* Highlights */}
          <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600">
            {project.architectureHighlights.slice(0, 3).map((item, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Tags */}
        <div className="mt-6 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 5 && (
              <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-xs text-slate-500">
                +{project.techStack.length - 5}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer CTA Bar */}
      <div className="flex items-center justify-between border-t border-slate-200/80 bg-slate-50/80 px-6 py-3.5">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:text-blue-600"
        >
          <span>Read Technical Case Study</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            <span>Live Demo</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </div>
  );
}
