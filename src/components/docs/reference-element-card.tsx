import Link from "next/link";
import { MiniTableDiagram } from "@/components/docs/mini-table-diagram";
import { formatTagName, isTagSlug } from "@/lib/content/tag-catalog";

export function ReferenceElementCard({
  slug,
  displayName,
  summary,
}: {
  slug: string;
  displayName: string;
  summary: string;
}) {
  const tag = isTagSlug(slug) ? slug : "table";
  return (
    <Link
      href={`/tags/${slug}`}
      className="reference-card group flex h-full flex-col gap-4 rounded-lg border border-border bg-white p-5 motion-safe:transition-[border-color,box-shadow] duration-150 hover:border-brand/50 hover:shadow-[0_1px_0_0_rgb(239_68_68_/_0.08)] focus-visible:border-brand sm:flex-row sm:items-start sm:gap-5"
      data-testid={`tag-card-${slug}`}
    >
      <MiniTableDiagram highlight={tag} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="font-mono text-[17px] font-semibold tracking-tight text-brand-dark">{formatTagName(slug)}</span>
        <span className="mt-1 text-[15px] font-semibold text-foreground">{displayName}</span>
        <span className="mt-1.5 text-sm leading-6 text-muted-foreground">{summary}</span>
        <span className="mt-auto pt-4 text-[13px] font-medium text-brand-dark">View reference →</span>
      </span>
    </Link>
  );
}

export function CompactReferenceCard({
  slug,
  displayName,
  summary,
}: {
  slug: string;
  displayName: string;
  summary: string;
}) {
  return (
    <Link
      href={`/tags/${slug}`}
      className="group flex h-full flex-col rounded-lg border border-border bg-white p-4 transition-colors duration-150 hover:border-brand/40"
    >
      <span className="font-mono text-[15px] font-medium">{formatTagName(slug)}</span>
      <span className="mt-1 text-[13px] font-medium">{displayName}</span>
      <span className="mt-1 text-[13px] leading-5 text-muted-foreground">{summary}</span>
    </Link>
  );
}
