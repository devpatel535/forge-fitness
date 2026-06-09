import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MY_BOOKINGS } from "@/lib/data";

export default function DashboardPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-lime">Welcome back, Alex</p>
            <h1 className="mt-1 text-4xl font-black tracking-tight">My dashboard</h1>
          </div>
          <Link
            href="/classes"
            className="rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-ink hover:bg-lime-dark"
          >
            Book another class
          </Link>
        </div>

        {/* Member stats */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { l: "Membership", v: "Unlimited", s: "Renews 1 Jul" },
            { l: "Classes this month", v: "11", s: "Personal best 🔥" },
            { l: "Streak", v: "6 weeks", s: "Keep it going" },
            { l: "Loyalty points", v: "320", s: "80 to next reward" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl border border-line bg-panel p-5">
              <div className="text-xs font-medium uppercase tracking-wide text-white/45">
                {s.l}
              </div>
              <div className="mt-2 text-2xl font-black text-white">{s.v}</div>
              <div className="mt-1 text-xs text-lime">{s.s}</div>
            </div>
          ))}
        </div>

        {/* Upcoming bookings */}
        <div className="mt-12">
          <h2 className="text-xl font-bold">Upcoming bookings</h2>
          <div className="mt-5 overflow-hidden rounded-2xl border border-line">
            <table className="w-full text-left text-sm">
              <thead className="bg-panel text-xs uppercase tracking-wide text-white/45">
                <tr>
                  <th className="px-5 py-3 font-semibold">Class</th>
                  <th className="px-5 py-3 font-semibold">Trainer</th>
                  <th className="px-5 py-3 font-semibold">When</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {MY_BOOKINGS.map((b) => (
                  <tr key={b.id} className="bg-ink/40">
                    <td className="px-5 py-4 font-semibold text-white">{b.name}</td>
                    <td className="px-5 py-4 text-white/65">{b.trainer}</td>
                    <td className="px-5 py-4 text-white/65">
                      {b.day} · {b.time}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                          b.status === "Confirmed"
                            ? "bg-lime/15 text-lime"
                            : "bg-amber-400/15 text-amber-300"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button className="text-xs font-semibold text-white/60 hover:text-orange-400">
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
