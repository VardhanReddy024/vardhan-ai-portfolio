import type { Metadata } from "next";
import React from "react";
import {
  Mail,
  Linkedin,
  Github,
  FileDown,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import EmailActions, { CopyEmailLink } from "@/components/EmailActions";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact details and profiles for Vardhan Kumar Reddy RamiReddy — open to AI Engineer, ML Engineer, and Software Engineering roles.",
  alternates: {
    canonical: `${PERSONAL_INFO.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div>
      {/* Header Band */}
      <div className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC]">
        <div className="hero-mesh pointer-events-none absolute inset-0" />
        <div className="dot-grid-masked pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
            Contact
          </span>
          <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Get in Touch
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            I&apos;m currently looking for AI Engineer, ML Engineer, and Software
            Engineering roles. Feel free to reach out if you&apos;d like to
            discuss a role or project.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Contact Details */}
          <div className="md:col-span-6 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-enterprise space-y-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300">
              <div className="flex items-center space-x-2 text-xs font-medium text-blue-700">
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </div>
              <div>
                <CopyEmailLink
                  email={PERSONAL_INFO.email}
                  className="text-base font-semibold text-[#0F172A]"
                />
              </div>
              <p className="text-xs text-slate-600">
                Best for role inquiries, interviews, and project discussions.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-enterprise space-y-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300">
              <div className="flex items-center space-x-2 text-xs font-medium text-blue-700">
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </div>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-sm font-semibold text-[#0F172A] hover:text-blue-600 transition-colors"
              >
                <span>linkedin.com/in/vardhankumarreddy</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              </a>
              <p className="text-xs text-slate-600">
                Connect for career updates and messaging.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-enterprise space-y-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300">
              <div className="flex items-center space-x-2 text-xs font-medium text-blue-700">
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </div>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-sm font-semibold text-[#0F172A] hover:text-blue-600 transition-colors"
              >
                <span>github.com/VardhanReddy024</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              </a>
              <p className="text-xs text-slate-600">
                Source repositories and commit history.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-enterprise space-y-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300">
              <div className="flex items-center space-x-2 text-xs font-medium text-teal-700">
                <MapPin className="h-3.5 w-3.5" />
                <span>Location</span>
              </div>
              <p className="text-sm font-semibold text-[#0F172A]">
                {PERSONAL_INFO.location}
              </p>
              <p className="text-xs text-slate-600">
                Open to relocation and remote roles.
              </p>
            </div>
          </div>

          {/* Direct Actions */}
          <div className="md:col-span-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-white to-blue-50/50 p-6 sm:p-8 shadow-enterprise space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center rounded-full border border-teal-200/70 bg-teal-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-700">
                Quick Action
              </span>
              <h2 className="text-lg font-bold tracking-tight text-[#0F172A]">
                Direct Message &amp; Resume
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Copy my email address directly, compose in Gmail, or download a
                PDF copy of my resume. I usually reply within 24 hours.
              </p>
            </div>

            <div className="space-y-3">
              <EmailActions
                email={PERSONAL_INFO.email}
                layout="stack"
                showMailto
              />

              <div className="pt-2 border-t border-slate-200/80">
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download
                  className="flex w-full items-center justify-center space-x-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <FileDown className="h-4 w-4 text-slate-600" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
