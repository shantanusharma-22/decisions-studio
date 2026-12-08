# Decisions Studio

Decisions Studio is a BYOK web evaluation workbench for Google's Gemini Decisions API (`gemini-decision-1`). It lets AI engineers upload sample text, image, PDF, audio, or video items, define yes/no or multiple-choice decision rubrics, inspect calibrated class probabilities and per-item latency in a single pass, and export copy-paste TypeScript or Python routing snippets.

## Original Source

- Problem signal: [X post on Gemini Decisions API](https://x.com/OdraivK/status/2130010086114545669)

## Tech Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and enter your Gemini API key in the BYOK settings panel when running live evaluations.

## MVP Scope

**In Scope:**
- Multimodal sample item uploader supporting text, image, PDF, audio, and video inputs.
- Yes/no and multiple-choice rubric builder with decision threshold controls.
- BYOK `gemini-decision-1` evaluation runner recording calibrated probabilities and per-item latency.
- Results matrix with threshold preview and borderline-case filtering.
- Copy-paste TypeScript and Python routing code export matching the active rubric.

**Out of Scope:**
- Managed eval hosting, team datasets, or persistent cloud database storage.
- Fine-tuning or custom model training pipelines.
- Automated production webhook ingestion.
