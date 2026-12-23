import { hasSanityConfig } from "@/sanity/env";
import { StudioClient } from "../studio-client";

export const metadata = {
  title: "HTML Tables Studio",
  description: "Private Sanity Studio for HTML Tables content. This route is not indexed.",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  if (!hasSanityConfig()) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16">
        <h1 className="text-2xl font-semibold">Sanity Studio</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and <code>NEXT_PUBLIC_SANITY_DATASET</code> to
          `.env.local` to open the Studio. The public generator works without these values.
        </p>
      </main>
    );
  }

  return <StudioClient />;
}
