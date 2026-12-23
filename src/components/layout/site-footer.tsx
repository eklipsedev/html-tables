import Link from "next/link";
import { Shield } from "lucide-react";
import { FooterGridWatermark } from "@/components/brand/illustrations";
import { Logo } from "@/components/brand/logo";
import { BackToTop } from "@/components/layout/back-to-top";
import { implementedNav } from "@/lib/site";

const toolLinks = [
  implementedNav.generator,
  implementedNav.csv,
  implementedNav.excel,
  implementedNav.sheets,
  implementedNav.markdown,
  implementedNav.json,
];
const referenceLinks = [implementedNav.tags, implementedNav.attributes, implementedNav.properties];
const resourceLinks = [
  implementedNav.blog,
  { href: implementedNav.faq.href, label: "Frequently Asked Questions" },
  implementedNav.contact,
  implementedNav.privacy,
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto overflow-hidden bg-charcoal text-zinc-300" data-site-chrome>
      <FooterGridWatermark className="right-[-24px] bottom-[-8px] h-56 w-80 opacity-30" />
      <div className="editorial-wrap relative grid gap-8 py-12 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:py-14">
        <div className="space-y-4 sm:col-span-2 lg:col-span-1">
          <Logo variant="dark" />
          <p className="max-w-xs text-[15px] leading-7 text-zinc-300">
            Create, customize, and export responsive HTML tables directly in your browser.
          </p>
          <p className="flex items-center gap-2 text-[13px] text-zinc-400">
            <Shield className="size-3.5 text-brand" aria-hidden="true" />
            Your data stays in your browser.
          </p>
        </div>
        <FooterGroup title="Tools" items={toolLinks} />
        <FooterGroup title="Reference" items={referenceLinks} />
        <FooterGroup title="Resources" items={resourceLinks} />
      </div>
      <div className="relative border-t border-white/10">
        <div className="editorial-wrap flex flex-col gap-3 py-5 text-[13px] text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} HTML Tables</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>Built by Josh Hartman</p>
            <BackToTop />
            <span className="font-mono text-[14px] text-brand">{`</table>`}</span>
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
  items: Array<{ href: string; label: string }>;
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-3 space-y-1 text-[15px] leading-7">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-zinc-300 transition-colors duration-150 hover:text-white">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
