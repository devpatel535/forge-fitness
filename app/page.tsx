import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClassExplorer from "@/components/ClassExplorer";
import { PLANS, TRAINERS } from "@/lib/data";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-grid">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-lime/10 blur-[120px]" />
        <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs font-semibold text-white/70">
              <span className="h-2 w-2 rounded-full bg-lime" /> Now booking — Summer 2026 timetable
            </span>
            <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl">
              Train harder.
              <br />
              <span className="text-lime">Book smarter.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/65">
              FORGE is a boutique strength &amp; conditioning gym in Radstock. Reserve your
              spot in HIIT, lifting, yoga, cycle and boxing classes in seconds — no phone
              calls, no faff.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#classes"
                className="rounded-full bg-lime px-6 py-3 font-bold text-ink transition hover:bg-lime-dark"
              >
                Browse classes
              </Link>
              <Link
                href="#pricing"
                className="rounded-full border border-line px-6 py-3 font-bold text-white transition hover:border-white/40"
              >
                See membership
              </Link>
            </div>
          </div>

          {/* Stat bar */}
          <div className="mt-16 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
            {[
              { v: "40+", l: "Classes / week" },
              { v: "12", l: "Expert trainers" },
              { v: "1.2k", l: "Active members" },
              { v: "4.9★", l: "Avg. rating" },
            ].map((s) => (
              <div key={s.l} className="bg-panel px-5 py-6">
                <div className="text-2xl font-black text-lime">{s.v}</div>
                <div className="mt-1 text-xs font-medium text-white/55">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Booking that actually works
          </h2>
          <p className="mt-3 max-w-2xl text-white/60">
            Built for members and the front desk alike — real-time availability, instant
            confirmation, zero double-bookings.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                t: "Real-time spots",
                d: "Live class capacity so members never turn up to a full session. Automatic waitlists fill cancellations.",
                icon: "⚡",
              },
              {
                t: "Book in seconds",
                d: "Two taps from timetable to confirmed. Calendar invite and reminder sent automatically.",
                icon: "📅",
              },
              {
                t: "Run the desk",
                d: "Staff dashboard to add classes, set capacity, and see every booking at a glance.",
                icon: "🛠️",
              },
            ].map((f) => (
              <div key={f.t} className="rounded-2xl border border-line bg-panel p-6">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-lime/10 text-xl">
                  {f.icon}
                </div>
                <h3 className="mt-4 text-lg font-bold">{f.t}</h3>
                <p className="mt-2 text-sm text-white/60">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Classes */}
      <section id="classes" className="border-b border-line bg-grid">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">This week's classes</h2>
              <p className="mt-3 max-w-xl text-white/60">
                Filter by discipline or day, then book your spot. (This is the live demo —
                try booking one.)
              </p>
            </div>
            <Link href="/dashboard" className="text-sm font-semibold text-lime hover:underline">
              View my bookings →
            </Link>
          </div>
          <div className="mt-10">
            <ClassExplorer />
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section id="trainers" className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Meet the coaches</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TRAINERS.map((t) => (
              <div key={t.name} className="rounded-2xl border border-line bg-panel p-6 text-center">
                <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-lime/15 text-2xl font-black text-lime">
                  {t.img}
                </div>
                <h3 className="mt-4 font-bold">{t.name}</h3>
                <p className="text-sm text-lime">{t.role}</p>
                <p className="mt-2 text-xs text-white/55">{t.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-b border-line bg-grid">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="text-center">
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Simple membership</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/60">
              Cancel anytime. No joining fee. All plans include the booking app.
            </p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={`relative flex flex-col rounded-2xl border p-7 ${
                  p.highlight ? "border-lime bg-panel glow" : "border-line bg-panel"
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-7 rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-bold">{p.name}</h3>
                <div className="mt-3 flex items-end gap-1">
                  <span className="text-4xl font-black">{p.price}</span>
                  <span className="mb-1 text-sm text-white/50">{p.period}</span>
                </div>
                <p className="mt-2 text-sm text-white/55">{p.blurb}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-white/75">
                      <span className="text-lime">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/login"
                  className={`mt-7 rounded-xl px-4 py-3 text-center text-sm font-bold transition ${
                    p.highlight
                      ? "bg-lime text-ink hover:bg-lime-dark"
                      : "border border-line text-white hover:border-white/40"
                  }`}
                >
                  Get started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="overflow-hidden rounded-3xl border border-line bg-panel p-10 text-center sm:p-16">
            <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
              Your first class is on us.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-white/60">
              Create an account, claim a free trial session, and feel the difference at FORGE.
            </p>
            <Link
              href="/login"
              className="mt-8 inline-block rounded-full bg-lime px-8 py-3 font-bold text-ink transition hover:bg-lime-dark"
            >
              Claim free class
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
