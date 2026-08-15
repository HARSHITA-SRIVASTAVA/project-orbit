"use client";

import { useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Engineering", href: "/engineering" },
  { label: "Experience", href: "/experience" },
  { label: "Milestones", href: "/milestones" },
  { label: "Contact", href: "/contact" },
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm font-bold text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100"
        aria-label="Toggle navigation menu"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {isOpen && (
        <div className="absolute left-6 right-6 top-20 z-50 rounded-[1.5rem] border border-slate-200 bg-white/90 p-4 shadow-xl shadow-blue-600/10 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}

            <a
              href="/resume.pdf"
              onClick={() => setIsOpen(false)}
              className="mt-1 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-bold text-white"
            >
              Resume ↗
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}