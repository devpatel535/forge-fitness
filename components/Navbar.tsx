"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/#classes", label: "Classes" },
  { href: "/#pricing", label: "Membership" },
  { href: "/#trainers", label: "Trainers" },
  { href: "/dashboard", label: "My Bookings" },
  { href: "/admin", label: "Admin" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-ink/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2 font-black tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-lime text-ink">F</span>
          <span className="text-lg">FORGE</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/70 transition hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className="text-sm font-semibold text-white/80 hover:text-white">
            Log in
          </Link>
          <Link
            href="/#classes"
            className="rounded-full bg-lime px-4 py-2 text-sm font-bold text-ink transition hover:bg-lime-dark"
          >
            Book a class
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="grid h-9 w-9 place-items-center rounded-lg border border-line md:hidden"
        >
          <span className="text-lg">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-line px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-white/80"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/#classes"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-lime px-4 py-2 text-center text-sm font-bold text-ink"
            >
              Book a class
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
