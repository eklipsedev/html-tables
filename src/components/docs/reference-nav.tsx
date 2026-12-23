import Link from "next/link";
import { cn } from "cn";
import { implementedNav } from "@/lib/site";

export type ReferenceNavItem = {
  href: string;
  label: string;
  slug?: string;
};

export function ReferenceNav({
  indexHref,
  indexLabel,
  ariaLabel,
  items,
  currentHref,
  more = true,
}: {
  indexHref: string;
  indexLabel: string;
  ariaLabel: string;
  items: ReferenceNavItem[];
  currentHref: string;
  more?: boolean;
}) {
  return (
    <nav aria-label={ariaLabel} className="text-[13px]" data-testid="docs-sidebar">
      <Link
        href={indexHref}
        className={cn(
          "mb-4 block font-medium hover:text-brand-dark",
          currentHref === indexHref ? "text-brand-dark" : "text-foreground",
        )}
      >
        {indexLabel}
      </Link>
      <ul className="space-y-0.5">
        {items.map((item) => {
          const active = item.href === currentHref;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block rounded-md px-2 py-1.5",
                  item.slug ? "font-mono" : "",
                  active ? "bg-brand-soft font-medium text-brand-dark" : "text-secondary-foreground hover:bg-muted",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      {more ? (
        <div className="mt-6 border-t border-border pt-4">
          <p className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">More reference</p>
          <ul className="mt-1.5 space-y-0.5">
            <li>
              <Link href={implementedNav.tags.href} className="block rounded-md px-2 py-1.5 hover:bg-muted">
                HTML Tags
              </Link>
            </li>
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
      ) : null}
    </nav>
  );
}
