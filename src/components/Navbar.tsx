"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, FileDown } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Projects", href: "/projects" },
    { name: "Experience", href: "/experience" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand with VR monogram */}
        <Link
          href="/"
          className="group flex items-center space-x-2.5 transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A] font-mono text-xs font-semibold tracking-tight text-white shadow-sm transition-colors group-hover:bg-blue-600">
            VR
          </span>
          <span className="text-sm font-semibold tracking-tight text-[#0F172A] sm:text-base">
            Vardhan Reddy
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center space-x-1 md:flex"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`rounded-lg px-3.5 py-1.5 text-sm transition-colors ${
                isActive(link.href)
                  ? "bg-slate-100 font-medium text-[#0F172A]"
                  : "text-slate-600 hover:bg-slate-100/70 hover:text-[#0F172A]"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <div className="ml-3 pl-3 border-l border-slate-200">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download
              className="inline-flex items-center space-x-1.5 rounded-lg bg-[#0F172A] px-3.5 py-1.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-600"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </div>
        </nav>

        {/* Mobile Menu Controls */}
        <div className="flex items-center space-x-2 md:hidden">
          <a
            href={PERSONAL_INFO.resumeUrl}
            download
            className="inline-flex items-center space-x-1 rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-white shadow-sm"
          >
            <FileDown className="h-3 w-3" />
            <span>Resume</span>
          </a>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-[#0F172A] focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="border-b border-slate-200 bg-white/95 backdrop-blur-md px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive(link.href)
                    ? "bg-slate-100 font-medium text-[#0F172A]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-[#0F172A]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
