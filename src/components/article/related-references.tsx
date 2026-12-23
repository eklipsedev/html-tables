import Link from "next/link";
import { implementedNav } from "@/lib/site";

export type RelatedReferenceLink = {
  href: string;
  label: string;
  kind: string;
};

export function relatedReferenceLinks({
  tagSlugs = [],
  propertySlugs = [],
  includeGenerator = true,
}: {
  tagSlugs?: string[];
  propertySlugs?: string[];
  includeGenerator?: boolean;
}): RelatedReferenceLink[] {
  const links: RelatedReferenceLink[] = [];
  for (const slug of tagSlugs.slice(0, 4)) {
    links.push({ href: `${implementedNav.tags.href}/${slug}`, label: `<${slug}>`, kind: "HTML" });
  }
  for (const slug of propertySlugs.slice(0, 4)) {
    links.push({ href: `${implementedNav.properties.href}/${slug}`, label: slug, kind: "CSS" });
  }
  if (includeGenerator) {
    links.push({ href: "/#generator", label: "HTML Table Generator", kind: "Tool" });
    links.push({ href: implementedNav.csv.href, label: "CSV to HTML", kind: "Tool" });
  }
  return links;
}

export function RelatedReferences({ links }: { links: RelatedReferenceLink[] }) {
  if (links.length === 0) return null;
  return (
    <nav className="mt-10 border-t border-border pt-8" aria-label="Related references">
      <p className="eyebrow">References</p>
      <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-foreground">Related developer references</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-3 py-1.5 text-[13px] text-foreground hover:border-brand/40"
            >
              <span className="font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase">{link.kind}</span>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
