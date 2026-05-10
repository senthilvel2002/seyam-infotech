import { NextResponse } from "next/server";

const DEFAULT_LOCAL = "http://127.0.0.1:8000";

function backendBaseUrl(): string | null {
  const raw = process.env.BACKEND_URL?.trim();
  if (raw) return raw.replace(/\/$/, "");
  if (process.env.VERCEL) return null;
  return DEFAULT_LOCAL;
}

export async function POST(req: Request) {
  const BACKEND_URL = backendBaseUrl();
  if (!BACKEND_URL) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Server configuration error: BACKEND_URL is not set. Add it under Project → Settings → Environment Variables on Vercel.",
        code: "BACKEND_URL_MISSING",
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON body." },
      { status: 400 }
    );
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25_000);

    const res = await fetch(`${BACKEND_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    }).finally(() => clearTimeout(timeoutId));

    let data: Record<string, unknown> = {};
    try {
      data = (await res.json()) as Record<string, unknown>;
    } catch {
      /* body not JSON */
    }

    if (!res.ok) {
      const detail = data.detail;
      let message = "Request could not be processed.";
      if (Array.isArray(detail)) {
        const first = detail[0] as { msg?: string; loc?: string[] } | undefined;
        message = first?.msg ?? message;
      } else if (typeof detail === "string") {
        message = detail;
      } else if (typeof data.message === "string") {
        message = data.message;
      }
      return NextResponse.json(
        { success: false, message, detail },
        { status: res.status }
      );
    }

    return NextResponse.json(data);
  } catch (err) {
    const isAbort =
      err instanceof Error &&
      (err.name === "AbortError" || err.name === "TimeoutError");
    const isFetch =
      err instanceof TypeError &&
      (err.message.includes("fetch") ||
        err.message.includes("ECONNREFUSED") ||
        err.message.includes("ENOTFOUND"));

    return NextResponse.json(
      {
        success: false,
        message:
          isAbort || isFetch
            ? "Unable to reach the API server. Set BACKEND_URL on Vercel to your deployed FastAPI URL (no trailing slash)."
            : "Something went wrong while sending your request.",
        code: "BACKEND_UNAVAILABLE",
      },
      { status: 503 }
    );
  }
}
