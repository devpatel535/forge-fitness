"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");

  return (
    <main className="grid min-h-screen place-items-center bg-grid px-5 py-12">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-lime/10 blur-[120px]" />
      <div className="relative w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2 font-black">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-lime text-ink">F</span>
          <span className="text-xl">FORGE</span>
        </Link>

        <div className="rounded-2xl border border-line bg-panel p-7">
          <div className="mb-6 grid grid-cols-2 rounded-xl border border-line p-1">
            {(["login", "signup"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-lg py-2 text-sm font-bold capitalize transition ${
                  mode === m ? "bg-lime text-ink" : "text-white/60 hover:text-white"
                }`}
              >
                {m === "login" ? "Log in" : "Sign up"}
              </button>
            ))}
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            {mode === "signup" && (
              <Field label="Full name" type="text" placeholder="Alex Morgan" />
            )}
            <Field label="Email" type="email" placeholder="you@email.com" />
            <Field label="Password" type="password" placeholder="••••••••" />

            <button className="mt-2 w-full rounded-xl bg-lime px-4 py-3 text-sm font-bold text-ink transition hover:bg-lime-dark">
              {mode === "login" ? "Log in" : "Create account"}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-white/35">
            <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
          </div>

          <button className="w-full rounded-xl border border-line py-3 text-sm font-semibold text-white/80 transition hover:border-white/30">
            Continue with Google
          </button>

          <p className="mt-6 text-center text-xs text-white/40">
            By continuing you agree to FORGE&apos;s Terms &amp; Privacy Policy.
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-white/50">
          <Link href="/" className="hover:text-white">
            ← Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}

function Field({
  label,
  type,
  placeholder,
}: {
  label: string;
  type: string;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/50">
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm outline-none transition focus:border-lime"
      />
    </label>
  );
}
