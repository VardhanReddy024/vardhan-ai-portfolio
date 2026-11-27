import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { CopyEmailLink } from "@/components/EmailActions";

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0F172A] font-mono text-[10px] font-semibold text-white">
                VR
              </span>
              <p className="text-sm font-semibold text-[#0F172A]">
                {PERSONAL_INFO.fullName}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
              <CopyEmailLink email={PERSONAL_INFO.email} />
              <span className="text-slate-300">•</span>
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F172A] transition-colors"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F172A] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PERSONAL_INFO.resumeUrl}
              download
              className="rounded-md border border-blue-200/80 bg-blue-50 px-2.5 py-1 text-blue-700 transition-colors hover:bg-blue-100"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-200/80 pt-5 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.fullName}.</p>
        </div>
      </div>
    </footer>
  );
}
