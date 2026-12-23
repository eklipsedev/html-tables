import Link from "next/link";
import { formatTagName } from "@/lib/content/tag-catalog";

export function PrevNextNav({
  previous,
  next,
}: {
  previous: { slug: string } | null;
  next: { slug: string } | null;
}) {
  if (!previous && !next) return null;
  return (
    <nav className="mt-10 grid gap-3 border-t border-border pt-6 sm:grid-cols-2" aria-label="Previous and next tags">
      {previous ? (
        <Link href={`/tags/${previous.slug}`} className="rounded-lg border border-border bg-white p-4 hover:border-brand/40">
          <span className="text-[12px] text-muted-foreground">Previous</span>
          <span className="mt-1 block font-mono text-sm font-medium">{formatTagName(previous.slug)}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={`/tags/${next.slug}`}
          className="rounded-lg border border-border bg-white p-4 text-right hover:border-brand/40"
        >
          <span className="text-[12px] text-muted-foreground">Next</span>
          <span className="mt-1 block font-mono text-sm font-medium">{formatTagName(next.slug)}</span>
        </Link>
      ) : null}
    </nav>
  );
}
