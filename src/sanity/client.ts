import { createClient } from "next-sanity";
import { sanityEnv } from "./env";

export function getSanityClient() {
  if (!sanityEnv.projectId || !sanityEnv.dataset) {
    return null;
  }

  return createClient({
    projectId: sanityEnv.projectId,
    dataset: sanityEnv.dataset,
    apiVersion: sanityEnv.apiVersion,
    useCdn: true,
    token: process.env.SANITY_API_READ_TOKEN,
    perspective: "published",
    stega: false,
  });
}
