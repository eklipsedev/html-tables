import Link from "next/link";
import { formatTagName } from "@/lib/content/tag-catalog";

export function InlineTag({ slug, href }: { slug: string; href?: string | null }) {
  const label = formatTagName(slug);
  if (!href) {
    return <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.92em]">{label}</code>;
  }
  return (
    <Link
      href={href}
      className="rounded bg-muted px-1 py-0.5 font-mono text-[0.92em] text-brand-dark hover:bg-brand-soft hover:underline"
    >
      {label}
    </Link>
  );
}

export function TagList({
  slugs,
  hrefFor,
}: {
  slugs: string[];
  hrefFor: (slug: string) => string | null;
}) {
  return (
    <>
      {slugs.map((slug, index) => (
        <span key={slug}>
          {index > 0 ? (index === slugs.length - 1 ? " and " : ", ") : null}
          <InlineTag slug={slug} href={hrefFor(slug)} />
        </span>
      ))}
    </>
  );
}
