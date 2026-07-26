import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  return {
    reactCompiler: true,
    // Keep Turbopack's live development artifacts away from production builds.
    // This allows `npm run build` to run safely while `npm run dev` is open.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  };
}
