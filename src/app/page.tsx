import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Github,
  Linkedin,
  FileDown,
  ArrowRight,
  ExternalLink,
  Award,
  Code2,
  Brain,
  Sparkles,
  Database,
  Layout,
  Cloud,
} from "lucide-react";
import {
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
  ACHIEVEMENTS,
  EXPERIENCES,
} from "@/data/portfolioData";
import ArchitecturePipeline from "@/components/ArchitecturePipeline";
import ProjectCard from "@/components/ProjectCard";
import EmailActions from "@/components/EmailActions";

const SKILL_ICON_MAP: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Languages: Code2,
  "AI & Machine Learning": Brain,
  "LLMs & Agent Workflows": Sparkles,
  "Backend & Databases": Database,
  Frontend: Layout,
  "Cloud & Tooling": Cloud,
};

export default function HomePage() {
  const flagshipProject = PROJECTS.find((p) => p.heroProject) || PROJECTS[0];
  const otherFeaturedProjects = PROJECTS.filter(
    (p) => !p.heroProject && p.featured
  );
  const nationalAchievement = ACHIEVEMENTS.find((a) => a.isFlagship);

  const risklensPipeline = [
    {
      step: "01",
      title: "Webhook Ingestion",
      status: "HMAC-SHA256",
      accent: false,
      detail: (
        <>
          Verifies Razorpay{" "}
          <code className="font-mono text-xs text-[#0F172A]">
            payment.captured
          </code>{" "}
          webhooks using{" "}
          <code className="font-mono text-xs text-[#0F172A]">HMAC-SHA256</code>{" "}
          (<code className="font-mono text-xs text-[#0F172A]">timingSafeEqual</code>).
        </>
      ),
    },
    {
      step: "02",
      title: "Idempotent Ledger",
      status: "PostgreSQL Lock",
      accent: false,
      detail:
        "Locks and deduplicates events in PostgreSQL so each transaction is recorded once.",
    },
    {
      step: "03",
      title: "Risk Scoring",
      status: "0–100 Score",
      accent: false,
      detail: (
        <>
          Runs an 8-feature tabular ML model to score transactions (
          <code className="font-mono text-xs text-[#0F172A]">0–100</code>) into{" "}
          <code className="font-mono text-xs text-[#0F172A]">ALLOW</code>,{" "}
          <code className="font-mono text-xs text-[#0F172A]">REVIEW</code>, or{" "}
          <code className="font-mono text-xs text-[#0F172A]">BLOCK</code>.
        </>
      ),
    },
    {
      step: "04",
      title: "Investigation Summary",
      status: "Gemini Audit",
      accent: true,
      detail:
        "Triggers Gemini on flagged transactions to explain the exact risk triggers for manual review.",
    },
  ];

  const formatExperienceSubtitle = (exp: (typeof EXPERIENCES)[number]) => {
    if (exp.organization === exp.period) {
      return `${exp.period} • ${exp.location}`;
    }
    if (exp.organization === "CodeHub Student Developer Community") {
      return exp.organization;
    }
    return `${exp.organization} • ${exp.location}`;
  };

  return (
    <div>
      {/* 1. HERO + RECOGNITION BANNER (Ambient Mesh + Masked Dot Grid) */}
      <div className="relative overflow-hidden bg-[#F8FAFC]">
        <div className="hero-mesh pointer-events-none absolute inset-0" />
        <div className="dot-grid-masked pointer-events-none absolute inset-0 opacity-35" />

        <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 space-y-14">
          {/* Hero Grid */}
          <section aria-labelledby="hero-title">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Copy & Actions */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center rounded-full border border-blue-200/70 bg-blue-50 px-3 py-1 font-mono text-xs font-medium text-blue-700">
                  AI &amp; Software Engineer • B.Tech AI &amp; Data Science (2027)
                </div>

                <h1
                  id="hero-title"
                  className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[44px] lg:leading-[1.14]"
                >
                  Vardhan Kumar Reddy RamiReddy
                </h1>

                <p className="max-w-2xl text-lg font-medium leading-relaxed text-[#0F172A] sm:text-xl">
                  I build practical AI agents, fraud detection pipelines, and
                  full-stack web applications.
                </p>

                <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  Final-year AI &amp; Data Science undergraduate focused on
                  turning LLM reasoning and machine learning models into reliable
                  backend systems. I work across Python, FastAPI, TypeScript,
                  and Next.js—combining deterministic code with targeted AI
                  workflows.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/projects"
                    className="inline-flex items-center space-x-2 rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-slate-900/15 transition-colors hover:bg-blue-600"
                  >
                    <span>View Projects</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <Github className="h-4 w-4 text-slate-600" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <Linkedin className="h-4 w-4 text-slate-600" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    download
                    className="inline-flex items-center space-x-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <FileDown className="h-4 w-4 text-slate-600" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>

              {/* Right Layered Editorial Portrait Frame */}
              <div className="lg:col-span-5 flex justify-start lg:justify-end">
                <div className="relative w-full max-w-[340px]">
                  <div className="pointer-events-none absolute -inset-3 -rotate-2 rounded-2xl border border-blue-200/50 bg-gradient-to-tr from-blue-100/80 via-indigo-50/70 to-teal-50/70" />
                  <div className="relative rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-100 to-blue-50/70 p-2 shadow-md">
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-white">
                      <Image
                        src="/profile.png"
                        alt={PERSONAL_INFO.fullName}
                        width={1086}
                        height={1448}
                        sizes="(max-width: 768px) 324px, 324px"
                        className="block h-full w-full object-cover object-top"
                        priority
                      />
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white/95 px-3.5 py-2.5 shadow-xs">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold leading-tight text-slate-900">
                          Vardhan Reddy
                        </p>
                        <p className="mt-0.5 text-xs leading-tight text-slate-500">
                          AI &amp; Software Engineer
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <span>Open to 2027 Roles</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. RECOGNITION BANNER (Executive Card Treatment) */}
          {nationalAchievement && (
            <section aria-label="2026 Recognition">
              <div className="rounded-2xl border border-slate-200 border-l-4 border-l-blue-600 bg-gradient-to-r from-white via-white to-blue-50/50 p-6 shadow-enterprise transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:border-l-blue-600 hover:shadow-enterprise-hover">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-blue-200/70 bg-blue-50 text-blue-600">
                      <Award className="h-5 w-5" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                          2026 Recognition
                        </span>
                        <span className="text-xs font-medium text-slate-600">
                          HiDevs × Google for Developers × AI House
                        </span>
                      </div>
                      <h2 className="text-base font-semibold text-[#0F172A] sm:text-lg">
                        Top 100 Builders — AI Agent Builder Series (National
                        Finale)
                      </h2>
                      <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
                        Selected among the top 100 builders nationwide and
                        invited to the National Finale for building end-to-end
                        autonomous agent workflows.
                      </p>
                    </div>
                  </div>

                  <div className="flex-shrink-0 self-start sm:self-center">
                    <Link
                      href="/experience"
                      className="inline-flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-sm transition-colors hover:border-blue-300 hover:text-blue-600"
                    >
                      <span>View experience</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* 3. FLAGSHIP PROJECT: RiskLens AI (Alternating Band) */}
      <section
        aria-labelledby="flagship-title"
        className="border-y border-slate-200/80 bg-[#F1F5F9]/80"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-enterprise">
            {/* Showcase Header Bar */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
              <div>
                <span className="inline-flex items-center rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                  Flagship Project
                </span>
                <h2
                  id="flagship-title"
                  className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
                >
                  RiskLens AI
                </h2>
                <p className="mt-0.5 text-sm font-medium text-slate-600 sm:text-base">
                  Real-time payment fraud scoring and automated investigation
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {flagshipProject.liveUrl && (
                  <a
                    href={flagshipProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-blue-600"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={flagshipProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <Github className="h-3.5 w-3.5 text-slate-600" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Two-Column Showcase Body */}
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
              {/* Left: Problem, Architecture & Stack */}
              <div className="lg:col-span-6 space-y-5">
                <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 space-y-1.5">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    The Problem
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Standard payment gateways only return a binary pass/fail
                    flag. When a transaction looks suspicious, merchants
                    don&apos;t know which signals triggered the risk score or
                    whether they should hold settlement.
                  </p>
                </div>

                <div className="rounded-xl border border-blue-200/70 bg-blue-50/40 p-4 space-y-1.5">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
                    Architecture &amp; Solution
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700">
                    RiskLens AI splits fraud detection into two layers: a fast,
                    deterministic Scikit-learn classifier for real-time scoring,
                    and a Google Gemini investigation agent that compiles a
                    readable audit summary when a payment needs review.
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {flagshipProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-1">
                  <Link
                    href={`/projects/${flagshipProject.slug}`}
                    className="inline-flex items-center space-x-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                  >
                    <span>Read RiskLens AI case study</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Right: Connected 4-Step Pipeline Flow */}
              <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
                <div className="flex items-center justify-between pb-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    System Pipeline
                  </span>
                  <span className="rounded-full border border-teal-200/80 bg-teal-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-700">
                    4 Stages
                  </span>
                </div>

                <ol className="relative space-y-4">
                  {risklensPipeline.map((item, idx) => (
                    <li key={item.step} className="relative flex items-start gap-4">
                      {/* Vertical Connector Rail */}
                      {idx < risklensPipeline.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute left-4 top-9 -bottom-4 w-px bg-slate-300"
                        />
                      )}

                      {/* Circular Step Badge */}
                      <span
                        className={`relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold shadow-sm ${
                          item.accent
                            ? "bg-blue-600 text-white"
                            : "bg-[#0F172A] text-white"
                        }`}
                      >
                        {item.step}
                      </span>

                      {/* Step Card */}
                      <div className="flex-1 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-[#0F172A]">
                            {item.title}
                          </p>
                          <span
                            className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${
                              item.accent
                                ? "border-blue-200/70 bg-blue-50 text-blue-700"
                                : "border-slate-200 bg-slate-100 text-slate-700"
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS */}
      <section aria-labelledby="featured-projects-title" className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                Systems Portfolio
              </span>
              <h2
                id="featured-projects-title"
                className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A]"
              >
                Featured Projects
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Selected engineering projects with source repositories and
                system write-ups.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center space-x-1 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              <span>View all projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherFeaturedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXPERIENCE & LEADERSHIP (Alternating Band) */}
      <section
        aria-labelledby="experience-section-title"
        className="border-y border-slate-200/80 bg-gradient-to-b from-[#EFF6FF]/60 to-[#F1F5F9]/75"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center rounded-full border border-teal-200/70 bg-teal-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-700">
                Background
              </span>
              <h2
                id="experience-section-title"
                className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A]"
              >
                Experience &amp; Leadership
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Internships, virtual engineering simulations, and student
                community work.
              </p>
            </div>
            <Link
              href="/experience"
              className="inline-flex items-center space-x-1 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              <span>Full timeline &amp; certificates</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="relative space-y-5 border-l-2 border-blue-200/80 pl-5 sm:pl-7">
            {EXPERIENCES.map((exp, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-enterprise transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-enterprise-hover sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] sm:-left-[35px] top-6 h-3 w-3 rounded-full border-2 border-white bg-blue-600 shadow-sm"
                />

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-[#0F172A]">
                        {exp.role}
                      </h3>
                      <span className="rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                        {exp.type}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600">
                      {exp.description}
                    </p>
                  </div>

                  <div className="flex flex-shrink-0 flex-col items-start gap-2 sm:items-end">
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700">
                      {formatExperienceSubtitle(exp)}
                    </span>

                    {exp.credentialUrl && (
                      <a
                        href={exp.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                      >
                        <span>Certificate ↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HOW I APPROACH AI ENGINEERING */}
      <section aria-labelledby="approach-section-title" className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
          <div className="border-b border-slate-200 pb-5">
            <span className="inline-flex items-center rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
              Engineering Workflow
            </span>
            <h2
              id="approach-section-title"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A]"
            >
              How I Approach AI Engineering
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Practical rules I follow when building software with LLMs and ML.
            </p>
          </div>

          <ArchitecturePipeline />
        </div>
      </section>

      {/* 7. TECH STACK (Alternating Band + Grid Cards) */}
      <section
        aria-labelledby="skills-section-title"
        className="border-y border-slate-200/80 bg-[#F1F5F9]/80"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
          <div className="border-b border-slate-200 pb-5">
            <span className="inline-flex items-center rounded-full border border-teal-200/70 bg-teal-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-700">
              Toolchain
            </span>
            <h2
              id="skills-section-title"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A]"
            >
              Tech Stack
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Languages, frameworks, and tools I use across my projects.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((category) => {
              const Icon = SKILL_ICON_MAP[category.title] || Code2;
              return (
                <div
                  key={category.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-enterprise transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-enterprise-hover"
                >
                  <div className="flex items-center space-x-3 border-b border-slate-100 pb-3.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-200/70 bg-blue-50 text-blue-600">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-semibold text-[#0F172A]">
                      {category.title}
                    </h3>
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-slate-200/70 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. GET IN TOUCH */}
      <section aria-labelledby="contact-cta-title" className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-white via-white to-blue-50/60 p-8 shadow-enterprise">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl space-y-2.5">
                <span className="inline-flex items-center rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                  Open to Roles
                </span>
                <h2
                  id="contact-cta-title"
                  className="text-2xl font-bold tracking-tight text-[#0F172A]"
                >
                  Get in Touch
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  I&apos;m currently looking for AI Engineer, ML Engineer, and
                  Software Engineering roles. Feel free to reach out if
                  you&apos;d like to discuss a role or project.
                </p>
                <p className="font-mono text-xs text-slate-500">
                  {PERSONAL_INFO.email}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
                <EmailActions email={PERSONAL_INFO.email} />
                <Link
                  href="/contact"
                  className="inline-flex items-center space-x-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <span>Contact Details</span>
                  <ArrowRight className="h-4 w-4 text-slate-600" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
