import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ExternalLink, Award } from "lucide-react";
import {
  EXPERIENCES,
  ACHIEVEMENTS,
  PERSONAL_INFO,
} from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Experience & Honors",
  description:
    "Internships, software engineering simulations (JPMorgan Chase, Deloitte, Tata Group), and national recognition for Vardhan Kumar Reddy RamiReddy.",
  alternates: {
    canonical: `${PERSONAL_INFO.siteUrl}/experience`,
  },
};

export default function ExperiencePage() {
  return (
    <div>
      {/* Header Band */}
      <div className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC]">
        <div className="hero-mesh pointer-events-none absolute inset-0" />
        <div className="dot-grid-masked pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
            Experience &amp; Honors
          </span>
          <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Experience, Simulations &amp; Recognition
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Internships, virtual engineering simulations, campus leadership, and
            technical competitions.
          </p>
        </div>
      </div>

      {/* Recognition & Certifications */}
      <section
        aria-labelledby="achievements-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-6"
      >
        <h2
          id="achievements-heading"
          className="text-xl font-bold tracking-tight text-[#0F172A]"
        >
          Recognition &amp; Certifications
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-enterprise transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-enterprise-hover ${
                item.isFlagship
                  ? "border-l-4 border-l-blue-600 bg-gradient-to-r from-white via-white to-blue-50/50 sm:col-span-2"
                  : ""
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  {item.isFlagship && (
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-blue-200/70 bg-blue-50 text-blue-600">
                      <Award className="h-4 w-4" />
                    </span>
                  )}
                  <span className="rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                    {item.badge}
                  </span>
                </div>
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-600">
                  {item.date}
                </span>
              </div>

              <h3 className="mt-3 text-base font-semibold text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-slate-700">
                {item.issuer}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>

              {item.credentialUrl && (
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                  >
                    <span>View verification</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Experience Timeline Band */}
      <section
        aria-labelledby="experience-heading"
        className="border-t border-slate-200/80 bg-[#F1F5F9]/75"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
          <h2
            id="experience-heading"
            className="text-xl font-bold tracking-tight text-[#0F172A]"
          >
            Internships &amp; Simulations
          </h2>

          <div className="relative space-y-5 border-l-2 border-blue-200/80 pl-5 sm:pl-7">
            {EXPERIENCES.map((exp, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-enterprise transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-enterprise-hover space-y-3"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] sm:-left-[35px] top-6 h-3 w-3 rounded-full border-2 border-white bg-blue-600 shadow-sm"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-[#0F172A]">
                      {exp.role}
                    </h3>
                    <span className="rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                      {exp.type}
                    </span>
                  </div>
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-600">
                    {exp.organization === exp.period
                      ? `${exp.period} • ${exp.location}`
                      : exp.organization === "CodeHub Student Developer Community"
                      ? exp.organization
                      : `${exp.organization} • ${exp.location}`}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-slate-600">
                  {exp.description}
                </p>

                {exp.highlights && exp.highlights.length > 0 && (
                  <ul className="space-y-1.5 pt-1 text-xs leading-relaxed text-slate-600">
                    {exp.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="flex items-start space-x-2">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-600" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {exp.credentialUrl && (
                  <div className="border-t border-slate-100 pt-3">
                    <a
                      href={exp.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                    >
                      <span>View Certificate ↗</span>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Navigation */}
          <div className="pt-6 flex justify-between items-center text-sm">
            <Link href="/about" className="text-slate-600 hover:text-[#0F172A]">
              ← About
            </Link>
            <Link
              href="/contact"
              className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              Get in touch →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
