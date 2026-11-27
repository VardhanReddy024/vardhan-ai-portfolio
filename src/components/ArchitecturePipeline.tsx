"use client";

import React, { useState } from "react";
import { HOW_I_BUILD_AI } from "@/data/portfolioData";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ArchitecturePipeline() {
  const [activeStep, setActiveStep] = useState(0);
  const current = HOW_I_BUILD_AI[activeStep];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-enterprise sm:p-8">
      {/* Stepper Controls */}
      <div className="flex flex-wrap gap-2">
        {HOW_I_BUILD_AI.map((item, idx) => {
          const isSelected = idx === activeStep;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`inline-flex items-center space-x-2 rounded-lg border px-3 py-2 text-xs font-medium transition-all duration-150 ${
                isSelected
                  ? "border-blue-600 bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300 hover:bg-white hover:text-[#0F172A]"
              }`}
            >
              <span
                className={`font-mono text-[11px] ${
                  isSelected ? "text-blue-100" : "text-slate-400"
                }`}
              >
                0{item.step}
              </span>
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Phase Architectural Detail Card */}
      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-5 py-4">
          <div className="flex items-center space-x-3">
            <span className="rounded-full border border-blue-200/70 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
              {current.tag}
            </span>
            <h3 className="text-base font-semibold text-[#0F172A]">
              {current.step}. {current.name}
            </h3>
          </div>
          <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-600">
            Step {current.step} of {HOW_I_BUILD_AI.length}
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {current.desc}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 text-xs">
            <span className="text-slate-500">
              Select any stage above to inspect the workflow details.
            </span>

            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() =>
                  setActiveStep(
                    (prev) => (prev - 1 + HOW_I_BUILD_AI.length) % HOW_I_BUILD_AI.length
                  )
                }
                className="inline-flex items-center space-x-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-[#0F172A]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveStep((prev) => (prev + 1) % HOW_I_BUILD_AI.length)
                }
                className="inline-flex items-center space-x-1 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1.5 font-medium text-blue-700 transition-colors hover:bg-blue-100"
              >
                <span>Next step</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
