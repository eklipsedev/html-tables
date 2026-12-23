import Link from "next/link";
import type { Article } from "@/lib/content/types";

export function ArticlePager({
  previous,
  next,
}: {
  previous: Article | null;
  next: Article | null;
}) {
  if (!previous && !next) return null;

  return (
    <nav className="mt-10 grid gap-3 sm:grid-cols-2" aria-label="Previous and next guides">
      {previous ? (
        <Link
          href={`/blog/${previous.slug}`}
          className="rounded-lg border border-border bg-white p-4 hover:border-brand/40 focus-visible:border-brand"
        >
          <span className="text-[12px] text-muted-foreground">← Previous guide</span>
          <span className="mt-1 block text-sm font-medium text-foreground">{previous.title}</span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next ? (
        <Link
          href={`/blog/${next.slug}`}
          className="rounded-lg border border-border bg-white p-4 text-left sm:text-right hover:border-brand/40 focus-visible:border-brand"
        >
          <span className="text-[12px] text-muted-foreground">Next guide →</span>
          <span className="mt-1 block text-sm font-medium text-foreground">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}
