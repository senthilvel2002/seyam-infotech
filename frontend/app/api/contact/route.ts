import { NextResponse } from "next/server";

const BACKEND_URL =
  process.env.BACKEND_URL?.replace(/\/$/, "") ?? "http://127.0.0.1:8000";

export async function POST(req: Request) {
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
            ? "Unable to reach the form server. Start the backend (uvicorn on port 8000) or set BACKEND_URL in .env.local."
            : "Something went wrong while sending your request.",
        code: "BACKEND_UNAVAILABLE",
      },
      { status: 503 }
    );
  }
}
