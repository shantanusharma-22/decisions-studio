import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      status: "scaffold_ready",
      message: "BYOK gemini-decision-1 evaluation runner is tracked in Issue #4.",
    },
    { status: 501 }
  );
}
