import Link from "next/link";
import { Shield } from "lucide-react";
import { FooterGridWatermark } from "@/components/brand/illustrations";
import { Logo } from "@/components/brand/logo";
import { BackToTop } from "@/components/layout/back-to-top";
import { implementedNav } from "@/lib/site";

const toolLinks = [
  { href: implementedNav.generator.href, label: "HTML Table Generator", shortLabel: "Generator" },
  implementedNav.csv,
  implementedNav.excel,
  implementedNav.sheets,
  implementedNav.markdown,
  implementedNav.json,
];

const referenceLinks = [implementedNav.tags, implementedNav.attributes, implementedNav.properties];

const resourceLinks = [
  { href: implementedNav.blog.href, label: "Blog & Guides" },
  { href: implementedNav.faq.href, label: "FAQs" },
  implementedNav.contact,
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto overflow-hidden bg-charcoal text-zinc-300" data-site-chrome>
      <div className="relative overflow-hidden">
        <FooterGridWatermark />
        <div className="editorial-wrap relative pt-8 pb-6 md:pt-11 md:pb-9 lg:pt-10 lg:pb-8">
          <div className="grid gap-6 md:grid-cols-[minmax(13.25rem,1.42fr)_minmax(10.75rem,1.05fr)_minmax(0,0.86fr)_minmax(0,0.8fr)] md:items-start md:gap-x-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(12.25rem,1.05fr)_minmax(0,0.9fr)_minmax(0,0.9fr)] lg:gap-x-10">
          <div className="max-w-sm space-y-2.5 md:space-y-3 lg:pr-3">
            <Logo variant="dark" size="footer" />
            <p className="text-[14px] leading-6 text-zinc-400">
              Free tools and resources for building better HTML tables.
            </p>
            <p className="flex items-start gap-2 text-[13px] leading-5 text-zinc-400 md:items-center">
              <Shield className="mt-0.5 size-3.5 shrink-0 text-brand md:mt-0" aria-hidden="true" />
              Your data stays in your browser.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-[minmax(0,1.16fr)_minmax(0,1fr)] gap-x-4 gap-y-5 sm:gap-x-6 md:contents"
          >
            <FooterGroup title="Tools" items={toolLinks} />
            <div className="flex min-w-0 flex-col gap-5 md:contents">
              <FooterGroup title="Reference" items={referenceLinks} />
              <FooterGroup title="Resources" items={resourceLinks} />
            </div>
          </nav>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="editorial-wrap flex flex-col gap-2.5 py-3.5 pb-[max(1.15rem,env(safe-area-inset-bottom))] text-[12px] text-zinc-400 md:flex-row md:items-center md:justify-between md:gap-6 md:py-4 md:text-[13px] lg:py-[18px]">
          <div className="flex items-center justify-between gap-4 md:justify-start md:gap-5">
            <p>© {year} HTML Tables</p>
            <Link
              href={implementedNav.privacy.href}
              className="inline-flex min-h-11 items-center text-zinc-400 transition-colors duration-150 hover:text-white md:min-h-0"
            >
              Privacy Policy
            </Link>
          </div>
          <div className="flex items-center justify-between gap-3 md:justify-end md:gap-5">
            <p className="min-w-0">
              Built by{" "}
              <a
                href="https://www.linkedin.com/in/jhart4595/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 transition-colors duration-150 hover:text-white"
              >
                Josh Hartman
              </a>
            </p>
            <div className="flex shrink-0 items-center gap-2.5 md:gap-3">
              <BackToTop />
              <span className="font-mono text-[13px] text-brand sm:text-[14px]">{`</table>`}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({
  title,
  items,
}: {
  title: string;
  items: Array<{ href: string; label: string; shortLabel?: string }>;
}) {
  const headingId = `footer-${title.toLowerCase()}`;

  return (
    <div className="min-w-0">
      <h2 id={headingId} className="text-[14px] font-semibold text-zinc-100">
        {title}
      </h2>
      <ul className="mt-1.5 md:mt-2" aria-labelledby={headingId}>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="inline-flex min-h-9 w-full items-center py-1 text-[14px] leading-5 text-zinc-400 transition-colors duration-150 hover:text-white md:min-h-8 md:py-1 lg:min-h-0 lg:py-0.5 lg:leading-6"
            >
              {item.shortLabel ? (
                <>
                  <span className="md:hidden">{item.shortLabel}</span>
                  <span className="hidden md:inline">{item.label}</span>
                </>
              ) : (
                item.label
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
