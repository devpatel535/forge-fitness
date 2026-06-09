import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClassExplorer from "@/components/ClassExplorer";

export default function ClassesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="border-b border-line bg-grid">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Class timetable</h1>
          <p className="mt-3 max-w-xl text-white/60">
            Filter by discipline or day and book your spot. Live capacity updates in real time.
          </p>
          <div className="mt-10">
            <ClassExplorer />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
