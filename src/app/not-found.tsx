import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo";

export const metadata = {
  ...createMetadata({
    title: "Page not found — HTML Tables",
    description: "The page you're looking for may have moved or no longer exists.",
    path: "/404",
  }),
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[50vh] w-full max-w-xl flex-col justify-center px-4">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-2 text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        The page you&apos;re looking for may have moved or no longer exists.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/#generator">Open Table Generator</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/blog">Browse guides</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/tags">Explore HTML tags</Link>
        </Button>
      </div>
    </main>
  );
}
