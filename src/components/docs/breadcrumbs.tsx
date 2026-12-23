import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_ORIGIN } from "@/lib/site";

export type Crumb = {
  label: string;
  href?: string;
};

export function Breadcrumbs({ items, compactLast = false }: { items: Crumb[]; compactLast?: boolean }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.label,
            item: item.href ? `${SITE_ORIGIN}${item.href === "/" ? "" : item.href}` : undefined,
          })),
        }}
      />
      <nav aria-label="Breadcrumb" className="text-[13px] text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, index) => (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {index > 0 ? (
                <span aria-hidden="true" className={compactLast && index === items.length - 1 ? "hidden sm:inline" : undefined}>
                  /
                </span>
              ) : null}
              {item.href && index < items.length - 1 ? (
                <Link href={item.href} className="hover:text-foreground">
                  {item.label}
                </Link>
              ) : (
                <span
                  className={
                    compactLast
                      ? "hidden max-w-[14rem] truncate text-foreground sm:inline md:max-w-xs"
                      : "font-mono text-foreground"
                  }
                >
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
