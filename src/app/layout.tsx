import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Decisions Studio — Gemini Decisions Workbench",
  description: "Benchmark closed-set probabilities and latency on gemini-decision-1.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
