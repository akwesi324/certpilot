import Image from "next/image";

export default function Footer() {
  return (
    <footer className="mt-auto px-4 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
      <Image src="/black-ninja.svg" alt="" width={37} height={40} unoptimized className="mx-auto mb-1.5" />
      &copy; Masked Group {new Date().getFullYear()} &middot; Practice questions are original and written against public exam
      objectives. CertPilot is not affiliated with, or endorsed by, any certification body. Exam names are trademarks of their owners.
    </footer>
  );
}
