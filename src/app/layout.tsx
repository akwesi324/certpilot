import type { Metadata } from "next";
import { Geist, Geist_Mono, Unbounded } from "next/font/google";
import "./globals.css";

const word = Unbounded({ variable: "--font-word", subsets: ["latin"], weight: ["700", "800"] });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CertPilot",
  description: "Exam practice and full exam simulations for cybersecurity certifications",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${word.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}<script src="/masked-assistant.js" data-bot="certpilot" data-off="/test/" defer /></body>
    </html>
  );
}
