import Link from "next/link";
import { logout } from "@/app/actions/auth";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import NavLinks from "@/components/NavLinks";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/session";
import { isAdmin } from "@/lib/admin";
import StartingGuide, { GuideButton, type GuideStep } from "@/components/StartingGuide";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const userId = await requireUserId();
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId }, select: { name: true } });
  const admin = await isAdmin(userId);
  const steps: GuideStep[] = [
    { title: `Welcome${user.name ? `, ${user.name}` : ""}`, body: "CertPilot helps you prepare for cybersecurity certification exams: practise each domain with an explanation for every answer, then sit full timed simulations." },
    { title: "Your dashboard", body: "Your progress and recent results live here, so you can see what to practise next.", target: 'a[href="/dashboard"]' },
    { title: "Pick an exam", body: "54 exams from 15 certification bodies. Practise one domain at a time, or sit a full simulation under real exam timing.", target: 'a[href="/exams"]' },
    { title: "Your history", body: "Every attempt is saved, so you can go back over your answers and watch your scores improve.", target: 'a[href="/history"]' },
    ...(admin ? [{ title: "Question bank", body: "As an admin you can add and review the questions everyone practises with.", target: 'a[href="/admin/generate"]' }] : []),
    { title: "Come back any time", body: "This button opens the guide again. Sign out is right next to it.", target: "[data-guide-replay]" },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
          <Link href="/dashboard" aria-label="Dashboard">
            <Logo />
          </Link>
          <NavLinks admin={admin} />
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-sm text-slate-500 sm:inline dark:text-slate-400">{user.name}</span>
            <GuideButton className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" />
            <form action={logout}>
              <button type="submit" className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">{children}</main>
      <Footer />
      <StartingGuide id={`certpilot:${userId}`} accent="#7c3aed" steps={steps} />
    </div>
  );
}
