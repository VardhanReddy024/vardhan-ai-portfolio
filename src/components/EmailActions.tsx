"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

function useCopyToClipboard(text: string, durationMs = 2000) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopied(true);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, durationMs);
    } catch {
      window.location.href = `mailto:${text}`;
    }
  };

  return { copied, copy };
}

interface EmailActionsProps {
  email?: string;
  layout?: "inline" | "stack";
  showMailto?: boolean;
  mailtoLabel?: string;
}

export function EmailActions({
  email = PERSONAL_INFO.email,
  layout = "inline",
  showMailto = false,
  mailtoLabel = "Or open default mail client",
}: EmailActionsProps) {
  const { copied, copy } = useCopyToClipboard(email);
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    email
  )}`;

  const isStacked = layout === "stack";

  return (
    <div
      className={
        isStacked
          ? "flex flex-col gap-3"
          : "flex flex-wrap items-center gap-3"
      }
    >
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${email} to clipboard`}
        className={`inline-flex items-center justify-center space-x-2 rounded-lg border px-4 py-2.5 text-sm font-medium shadow-sm transition-colors ${
          isStacked ? "w-full" : ""
        } ${
          copied
            ? "border-emerald-300 bg-emerald-50 text-emerald-700"
            : "border-[#0F172A] bg-[#0F172A] text-white shadow-slate-900/15 hover:border-blue-600 hover:bg-blue-600"
        }`}
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-emerald-600" />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" />
            <span>Copy Email</span>
          </>
        )}
      </button>

      <a
        href={gmailUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center space-x-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 ${
          isStacked ? "w-full" : ""
        }`}
      >
        <Mail className="h-4 w-4 text-slate-600" />
        <span>Open in Gmail</span>
        <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
      </a>

      {showMailto && (
        <a
          href={`mailto:${email}`}
          className="inline-flex items-center justify-center space-x-1.5 pt-0.5 text-xs font-medium text-slate-500 hover:text-blue-600 hover:underline transition-colors"
        >
          <span>{mailtoLabel}</span>
          <span className="font-mono">({email})</span>
        </a>
      )}
    </div>
  );
}

export function CopyEmailLink({
  email = PERSONAL_INFO.email,
  className = "text-xs text-slate-600",
}: {
  email?: string;
  className?: string;
}) {
  const { copied, copy } = useCopyToClipboard(email);

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={copy}
        title="Click to copy email address"
        className={`inline-flex items-center space-x-1.5 text-left hover:text-blue-600 transition-colors ${className}`}
      >
        <span>{email}</span>
        {copied ? (
          <Check className="h-3 w-3 text-emerald-600" />
        ) : (
          <Copy className="h-3 w-3 text-slate-400" />
        )}
      </button>

      {copied ? (
        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
          Copied
        </span>
      ) : (
        <a
          href={`mailto:${email}`}
          aria-label={`Send email to ${email} via mail client`}
          title="Open in default mail client"
          className="inline-flex items-center text-slate-400 hover:text-[#0F172A] transition-colors"
        >
          <Mail className="h-3 w-3" />
        </a>
      )}
    </span>
  );
}

export default EmailActions;
