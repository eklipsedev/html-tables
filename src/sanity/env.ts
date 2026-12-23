export const SANITY_PROJECT_ID = "e93yncch";
export const SANITY_DATASET = "production";
export const SANITY_API_VERSION = "2025-01-01";

export const sanityEnv = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || SANITY_DATASET,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || SANITY_API_VERSION,
};

export function hasSanityConfig(): boolean {
  return Boolean(sanityEnv.projectId && sanityEnv.dataset);
}

export type ContentSource = "fixtures" | "sanity";

export function contentSource(): ContentSource {
  if (process.env.CONTENT_SOURCE === "fixtures") return "fixtures";
  if (process.env.CONTENT_SOURCE === "sanity") return "sanity";
  if (process.env.VERCEL || process.env.VERCEL_ENV) return "sanity";
  return process.env.NODE_ENV === "production" ? "sanity" : "fixtures";
}
