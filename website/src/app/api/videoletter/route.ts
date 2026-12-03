import { NextResponse } from "next/server";

import { isValidEmail, subscribeToVideoLetter, videoLetterPreviewMessage } from "@/lib/videoletter";

export async function POST(request: Request) {
  let body: { email?: unknown; company?: unknown };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Send a valid email address." }, { status: 400 });
  }

  if (typeof body.company === "string" && body.company.trim()) {
    return NextResponse.json({ ok: true, preview: true, message: videoLetterPreviewMessage });
  }

  if (typeof body.email !== "string" || !isValidEmail(body.email)) {
    return NextResponse.json({ ok: false, message: "Send a valid email address." }, { status: 400 });
  }

  const result = await subscribeToVideoLetter(body.email.trim());
  return NextResponse.json(result, { status: result.ok ? 200 : result.preview ? 200 : 501 });
}
