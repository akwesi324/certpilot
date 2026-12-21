import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import Stage from "@/components/Stage";
import { CATEGORY, EXAMS, PASS_MARK, examsByVendor } from "@/lib/exams";
import { card } from "@/lib/ui";
import "./hero.css";

export const dynamic = "force-dynamic";

const FEATURES = [
  { title: "Practice by domain", body: "Short sets on the areas you choose, with an explanation for every option straight after each question." },
  { title: "Real exam simulations", body: "The real question count and time limit, weighted like the official exam, with no feedback until you submit." },
  { title: `Scored against ${PASS_MARK}%`, body: "Every test is marked against an 80% pass mark and broken down by domain, so you know exactly what to revise." },
  { title: "Retake anytime", body: "Practice and simulations can be repeated as often as you like; you see the questions you have answered least first." },
];

export default async function Home() {
  const session = await auth();
  if (session?.user) redirect("/dashboard");

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <section className="stage">
        <p className="word" aria-hidden="true">PASS</p>
        <Stage className="thing" />
        <header className="bar"><Logo /><Link href="/login" className="go alt">Sign in</Link></header>
        <div className="foot">
          <div>
            <h1>Your study partner for cybersecurity certifications</h1>
            <p>Practise each domain, understand every answer, and sit full simulations until you are passing every time.</p>
            <div className="acts"><Link href="/login" className="go">Sign in to study</Link><Link href="/register" className="go alt">I have an invitation</Link></div>
          </div>
          <div className="gauge">
            <svg viewBox="0 0 148 148" aria-hidden="true"><circle cx="74" cy="74" r="66" fill="none" stroke="#ffffff30" strokeWidth="9" /><circle cx="74" cy="74" r="66" fill="none" stroke="#ffd27a" strokeWidth="9" strokeLinecap="round" pathLength="100" strokeDasharray={`${PASS_MARK} 100`} transform="rotate(-90 74 74)" /></svg>
            <b>{PASS_MARK}%</b><small>the mark we hold you to, in {EXAMS.length} exams</small>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-16">

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className={`${card} transition hover:shadow-md`}>
              <h2 className="font-semibold text-slate-900 dark:text-white">{f.title}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{f.body}</p>
            </div>
          ))}
        </section>

        <section className="py-12">
          <h2 className="text-center text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {CATEGORY} exams covered &middot; {EXAMS.length}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {examsByVendor().map(({ vendor, exams }) => (
              <div key={vendor.name} className={`${card} transition hover:shadow-md`}>
                <h3 className="font-semibold text-slate-900 dark:text-white">{vendor.fullName}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{exams.map((e) => e.code).join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
