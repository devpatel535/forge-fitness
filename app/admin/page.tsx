import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ADMIN_STATS, CLASSES } from "@/lib/data";

export default function AdminPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-lime">Staff portal</p>
            <h1 className="mt-1 text-4xl font-black tracking-tight">Admin dashboard</h1>
          </div>
          <button className="rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-ink hover:bg-lime-dark">
            + New class
          </button>
        </div>

        {/* Stats */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADMIN_STATS.map((s) => (
            <div key={s.label} className="rounded-2xl border border-line bg-panel p-5">
              <div className="text-xs font-medium uppercase tracking-wide text-white/45">
                {s.label}
              </div>
              <div className="mt-2 text-2xl font-black text-white">{s.value}</div>
              <div className="mt-1 text-xs font-semibold text-lime">{s.delta} vs last week</div>
            </div>
          ))}
        </div>

        {/* Manage classes */}
        <div className="mt-12">
          <h2 className="text-xl font-bold">Manage classes</h2>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-panel text-xs uppercase tracking-wide text-white/45">
                <tr>
                  <th className="px-5 py-3 font-semibold">Class</th>
                  <th className="px-5 py-3 font-semibold">Trainer</th>
                  <th className="px-5 py-3 font-semibold">Schedule</th>
                  <th className="px-5 py-3 font-semibold">Capacity</th>
                  <th className="px-5 py-3 font-semibold">Fill</th>
                  <th className="px-5 py-3 font-semibold text-right">Manage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {CLASSES.map((c) => {
                  const pct = Math.round((c.booked / c.capacity) * 100);
                  return (
                    <tr key={c.id} className="bg-ink/40">
                      <td className="px-5 py-4">
                        <div className="font-semibold text-white">{c.name}</div>
                        <div className="text-xs text-white/45">{c.category}</div>
                      </td>
                      <td className="px-5 py-4 text-white/65">{c.trainer}</td>
                      <td className="px-5 py-4 text-white/65">
                        {c.day} · {c.time}
                      </td>
                      <td className="px-5 py-4 text-white/65">
                        {c.booked}/{c.capacity}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
                            <div
                              className={`h-full rounded-full ${pct >= 100 ? "bg-orange-400" : "bg-lime"}`}
                              style={{ width: `${Math.min(100, pct)}%` }}
                            />
                          </div>
                          <span className="text-xs text-white/55">{pct}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button className="text-xs font-semibold text-white/60 hover:text-white">
                          Edit
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
