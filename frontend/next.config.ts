import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const nextConfig: NextConfig = {};

export default function config(phase: string): NextConfig {
  // Fail the build rather than ship a site that cannot reach its API
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.NEXT_PUBLIC_API_URL) {
    throw new Error("Set NEXT_PUBLIC_API_URL to your backend address ending in /api.");
  }
  return nextConfig;
}
