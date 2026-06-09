import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-panel">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 font-black">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-lime text-ink">F</span>
            <span className="text-lg">FORGE</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-white/55">
            Boutique strength &amp; conditioning gym. Train harder, book smarter.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-white/50">Visit</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>14 Frome Road</li>
            <li>Radstock, BA3 3DH</li>
            <li>United Kingdom</li>
            <li className="pt-2 text-lime">Open 06:00 – 22:00</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-white/50">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link href="/#classes" className="hover:text-white">Class timetable</Link></li>
            <li><Link href="/#pricing" className="hover:text-white">Membership</Link></li>
            <li><Link href="/dashboard" className="hover:text-white">My bookings</Link></li>
            <li><Link href="/admin" className="hover:text-white">Staff portal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-white/50">Stay in the loop</h4>
          <p className="mt-4 text-sm text-white/60">New classes &amp; offers, no spam.</p>
          <div className="mt-3 flex gap-2">
            <input
              type="email"
              placeholder="you@email.com"
              className="w-full rounded-lg border border-line bg-ink px-3 py-2 text-sm outline-none focus:border-lime"
            />
            <button className="rounded-lg bg-lime px-3 py-2 text-sm font-bold text-ink hover:bg-lime-dark">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} FORGE Fitness. Demo build.</p>
          <p>Next.js · NestJS · TypeScript</p>
        </div>
      </div>
    </footer>
  );
}
