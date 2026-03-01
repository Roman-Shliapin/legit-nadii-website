"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Головна" },
  { href: "/pro-nas", label: "Про нас" },
  { href: "/diyalnist", label: "Діяльність" },
  { href: "/zvity", label: "Звіти" },
  { href: "/dopomohity", label: "Як допомогти" },
  { href: "/kontakty", label: "Контакти" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6"
        aria-label="Головна навігація"
      >
        <Link
          href="/"
          className="font-[family-name:var(--font-cormorant)] text-lg font-semibold tracking-tight text-[var(--foreground)] transition-colors hover:text-[var(--accent)] sm:text-xl"
        >
          Легіт Надії
        </Link>
        <ul className="hidden items-center gap-4 text-sm lg:flex lg:gap-6">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/dopomohity"
              className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              Підтримати
            </Link>
          </li>
        </ul>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-1.5 rounded-lg text-[var(--foreground)] hover:bg-[var(--border)] lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Закрити меню" : "Відкрити меню"}
        >
          <span
            className={`block h-0.5 w-5 rounded-full bg-current transition-transform ${mobileOpen ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 rounded-full bg-current transition-opacity ${mobileOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 rounded-full bg-current transition-transform ${mobileOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </nav>
      <div
        className={`overflow-hidden transition-all duration-200 lg:hidden ${mobileOpen ? "max-h-[28rem]" : "max-h-0"}`}
      >
        <ul className="flex flex-col gap-1 border-t border-[var(--border)] bg-[var(--background)] px-4 py-4">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-4 py-3 text-[var(--text-muted)] transition-colors hover:bg-[var(--border)] hover:text-[var(--accent)]"
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/dopomohity"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg bg-[var(--accent)] px-4 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              Підтримати
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
