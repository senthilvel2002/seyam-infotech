import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Contact form is handled by app/api/contact/route.ts (forwards to FastAPI).
  // Set BACKEND_URL in .env.local if the API is not on http://127.0.0.1:8000
};

export default nextConfig;
