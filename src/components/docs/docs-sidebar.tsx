import Link from "next/link";
import { cn } from "cn";
import { formatTagName, groupTagsByCategory } from "@/lib/content/tag-catalog";
import { implementedNav } from "@/lib/site";

export function DocsSidebar({
  items,
  activeSlug,
  currentHref,
}: {
  items: Array<{ slug: string }>;
  activeSlug?: string;
  currentHref: string;
}) {
  const groups = groupTagsByCategory(items);
  return (
    <nav aria-label="HTML tags" className="text-[13px]" data-testid="docs-sidebar">
      <Link
        href="/tags"
        className={cn(
          "mb-4 block font-medium hover:text-brand-dark",
          currentHref === "/tags" ? "text-brand-dark" : "text-foreground",
        )}
      >
        All HTML Tags
      </Link>
      <div className="space-y-5">
        {groups.map(({ category, items: groupItems }) => (
          <div key={category.id}>
            <p className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">{category.label}</p>
            <ul className="mt-1.5 space-y-0.5">
              {groupItems.map((item) => {
                const active = item.slug === activeSlug;
                return (
                  <li key={item.slug}>
                    <Link
                      href={`/tags/${item.slug}`}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center rounded-md px-2 py-1.5 font-mono",
                        active
                          ? "bg-brand-soft font-medium text-brand-dark"
                          : "text-secondary-foreground hover:bg-muted",
                      )}
                    >
                      {formatTagName(item.slug)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-6 border-t border-border pt-4">
        <p className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">More reference</p>
        <ul className="mt-1.5 space-y-0.5">
          <li>
            <Link href={implementedNav.attributes.href} className="block rounded-md px-2 py-1.5 hover:bg-muted">
              HTML Attributes
            </Link>
          </li>
          <li>
            <Link href={implementedNav.properties.href} className="block rounded-md px-2 py-1.5 hover:bg-muted">
              CSS Properties
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
