"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, CLASSES, DAYS, GymClass } from "@/lib/data";

function intensityDots(level: number) {
  return (
    <span className="flex items-center gap-1">
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 rounded-full ${i <= level ? "bg-lime" : "bg-white/15"}`}
        />
      ))}
    </span>
  );
}

export default function ClassExplorer() {
  const [category, setCategory] = useState<string>("All");
  const [day, setDay] = useState<string>("All");
  const [selected, setSelected] = useState<GymClass | null>(null);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return CLASSES.filter(
      (c) =>
        (category === "All" || c.category === category) &&
        (day === "All" || c.day === day)
    );
  }, [category, day]);

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                category === cat
                  ? "border-lime bg-lime text-ink"
                  : "border-line text-white/70 hover:border-white/30 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setDay("All")}
            className={`rounded-lg border px-3 py-1 text-xs font-bold uppercase tracking-wide transition ${
              day === "All" ? "border-white/40 text-white" : "border-line text-white/50 hover:text-white"
            }`}
          >
            All days
          </button>
          {DAYS.map((d) => (
            <button
              key={d}
              onClick={() => setDay(d)}
              className={`rounded-lg border px-3 py-1 text-xs font-bold uppercase tracking-wide transition ${
                day === d ? "border-white/40 text-white" : "border-line text-white/50 hover:text-white"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => {
          const spotsLeft = c.capacity - c.booked;
          const full = spotsLeft <= 0;
          const booked = confirmedId === c.id;
          return (
            <div
              key={c.id}
              className="group flex flex-col rounded-2xl border border-line bg-panel p-5 transition hover:border-white/20"
            >
              <div className="flex items-start justify-between">
                <span className="rounded-md bg-lime/10 px-2 py-1 text-xs font-bold uppercase tracking-wide text-lime">
                  {c.category}
                </span>
                {intensityDots(c.intensity)}
              </div>

              <h3 className="mt-4 text-lg font-bold text-white">{c.name}</h3>
              <p className="mt-1 text-sm text-white/55">with {c.trainer}</p>

              <div className="mt-4 flex items-center gap-4 text-sm text-white/70">
                <span className="font-semibold text-white">{c.day}</span>
                <span>{c.time}</span>
                <span>· {c.duration} min</span>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span
                  className={`text-xs font-semibold ${
                    full ? "text-orange-400" : spotsLeft <= 3 ? "text-amber-300" : "text-white/50"
                  }`}
                >
                  {full ? "Waitlist only" : `${spotsLeft} spots left`}
                </span>
                <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-lime"
                    style={{ width: `${Math.min(100, (c.booked / c.capacity) * 100)}%` }}
                  />
                </div>
              </div>

              <button
                onClick={() => setSelected(c)}
                disabled={booked}
                className={`mt-5 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  booked
                    ? "cursor-default bg-lime/20 text-lime"
                    : full
                    ? "border border-line text-white hover:border-white/40"
                    : "bg-lime text-ink hover:bg-lime-dark"
                }`}
              >
                {booked ? "✓ Booked" : full ? "Join waitlist" : "Book now"}
              </button>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-white/50">No classes match those filters.</p>
      )}

      {/* Booking modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-line bg-panel p-6 glow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="rounded-md bg-lime/10 px-2 py-1 text-xs font-bold uppercase tracking-wide text-lime">
                  {selected.category}
                </span>
                <h3 className="mt-3 text-xl font-bold text-white">{selected.name}</h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-white/50 hover:text-white"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <dl className="mt-5 space-y-3 rounded-xl border border-line bg-ink p-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-white/50">Trainer</dt>
                <dd className="font-semibold text-white">{selected.trainer}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-white/50">When</dt>
                <dd className="font-semibold text-white">
                  {selected.day} · {selected.time}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-white/50">Duration</dt>
                <dd className="font-semibold text-white">{selected.duration} min</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-white/50">Availability</dt>
                <dd className="font-semibold text-white">
                  {Math.max(0, selected.capacity - selected.booked)} / {selected.capacity} open
                </dd>
              </div>
            </dl>

            <button
              onClick={() => {
                setConfirmedId(selected.id);
                setSelected(null);
              }}
              className="mt-5 w-full rounded-xl bg-lime px-4 py-3 text-sm font-bold text-ink transition hover:bg-lime-dark"
            >
              Confirm booking
            </button>
            <p className="mt-3 text-center text-xs text-white/40">
              Free cancellation up to 4 hours before class.
            </p>
          </div>
        </div>
      )}

      {/* Confirmation toast */}
      {confirmedId && !selected && (
        <div className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full border border-lime/40 bg-panel px-5 py-3 text-sm font-semibold text-white shadow-lg glow">
          ✓ Spot booked — see you there. <span className="text-lime">Added to My Bookings.</span>
        </div>
      )}
    </div>
  );
}
