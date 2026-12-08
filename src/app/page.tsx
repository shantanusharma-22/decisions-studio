import { Gauge } from "lucide-react";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 px-6 py-12">
      <div className="flex items-center gap-3">
        <Gauge className="h-7 w-7 text-sky-400" />
        <h1 className="text-2xl font-semibold tracking-tight">Decisions Studio</h1>
      </div>
      <p className="text-sm text-slate-300">
        BYOK evaluation workbench for Google&apos;s Gemini Decisions API (<code>gemini-decision-1</code>):
        test multimodal rubrics, inspect calibrated probabilities, and export routing code.
      </p>
      <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-5 text-sm text-slate-300">
        Starter workspace initialized. Follow the sequential GitHub Issues to build the uploader,
        rubric builder, BYOK evaluation runner, probability matrix, and code exporter.
      </div>
    </main>
  );
}
