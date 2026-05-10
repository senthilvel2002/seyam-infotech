import { NextResponse } from "next/server";

const DEFAULT_LOCAL = "http://127.0.0.1:8000";

/** Strip trailing slash and accidental `/api` so we always call `${base}/api/contact`. */
function normalizeBackendUrl(raw: string): string {
  let u = raw.trim().replace(/\/+$/, "");
  if (u.toLowerCase().endsWith("/api")) {
    u = u.slice(0, -4).replace(/\/+$/, "");
  }
  return u;
}

function backendBaseUrl(): string | null {
  const raw = process.env.BACKEND_URL?.trim();
  if (raw) return normalizeBackendUrl(raw);
  if (process.env.VERCEL) return null;
  return DEFAULT_LOCAL;
}

/** `*.railway.internal` only works inside Railway — Vercel/serverless cannot use it. */
function usesPrivateRailwayUrl(base: string): boolean {
  const candidate = /^https?:\/\//i.test(base) ? base : `https://${base}`;
  try {
    const host = new URL(candidate).hostname.toLowerCase();
    return host.endsWith(".railway.internal");
  } catch {
    return base.toLowerCase().includes("railway.internal");
  }
}

function isLikelyNetworkError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  const msg = err.message.toLowerCase();
  const cause = err.cause;
  const causeMsg =
    cause instanceof Error ? cause.message.toLowerCase() : "";
  const combined = `${msg} ${causeMsg}`;
  return (
    err.name === "AbortError" ||
    err.name === "TimeoutError" ||
    err instanceof TypeError ||
    combined.includes("fetch") ||
    combined.includes("econnrefused") ||
    combined.includes("enotfound") ||
    combined.includes("etimedout") ||
    combined.includes("getaddrinfo") ||
    combined.includes("network") ||
    combined.includes("certificate") ||
    combined.includes("ssl") ||
    combined.includes("tls") ||
    combined.includes("socket")
  );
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

  if (usesPrivateRailwayUrl(BACKEND_URL)) {
    return NextResponse.json(
      {
        success: false,
        code: "BACKEND_URL_PRIVATE_RAILWAY",
        message:
          "BACKEND_URL is set to a private Railway address (*.railway.internal). That only works inside Railway, not from Vercel. Fix: Railway → your backend service → Settings → Networking → enable “Generate Domain” or Public URL → copy the https://….up.railway.app link. In Vercel → Environment Variables → set BACKEND_URL to that exact https URL (no path, no trailing slash) → Redeploy.",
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

  const target = `${BACKEND_URL}/api/contact`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25_000);

    const res = await fetch(target, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
      cache: "no-store",
    }).finally(() => clearTimeout(timeoutId));

    let data: Record<string, unknown> = {};
    try {
      const text = await res.text();
      if (text) data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      /* body not JSON */
    }

    if (!res.ok) {
      const detail = data.detail;
      let message = `API error (${res.status}). Check that ${BACKEND_URL} is reachable and /api/contact exists.`;
      if (Array.isArray(detail)) {
        const first = detail[0] as { msg?: string; loc?: string[] } | undefined;
        message = first?.msg ?? message;
      } else if (typeof detail === "string") {
        message = detail;
      } else if (typeof data.message === "string") {
        message = data.message;
      }
      return NextResponse.json(
        { success: false, message, detail, upstreamStatus: res.status },
        { status: res.status >= 400 && res.status < 600 ? res.status : 502 }
      );
    }

    return NextResponse.json(data);
  } catch (err) {
    const net = isLikelyNetworkError(err);
    const hint =
      "Use your Railway public URL (https://…up.railway.app), not *.railway.internal. " +
      "No trailing slash. Prefer https://. Redeploy Vercel after changing BACKEND_URL.";

    return NextResponse.json(
      {
        success: false,
        message: net
          ? `Cannot reach API at ${BACKEND_URL}. ${hint}`
          : `Unexpected error proxying to API. ${hint}`,
        code: "BACKEND_UNAVAILABLE",
        debug:
          process.env.NODE_ENV === "development" && err instanceof Error
            ? err.message
            : undefined,
      },
      { status: 503 }
    );
  }
}
