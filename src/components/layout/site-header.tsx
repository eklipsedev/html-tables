"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ComponentType } from "react";
import {
  BookOpen,
  ChevronDown,
  Code2,
  FileJson,
  FileSpreadsheet,
  FileText,
  HelpCircle,
  Menu,
  Table2,
  Tags,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { SearchDialog } from "@/components/search/search-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { SearchItem } from "@/lib/search";
import { implementedNav } from "@/lib/site";
import { cn } from "cn";

type NavItem = {
  href: string;
  label: string;
  description?: string;
  icon?: ComponentType<{ className?: string }>;
};

const convertLinks: NavItem[] = [
  { ...implementedNav.csv, description: "Import a CSV file.", icon: FileText },
  { ...implementedNav.excel, description: "Paste a spreadsheet range.", icon: FileSpreadsheet },
  { ...implementedNav.sheets, description: "Paste from Google Sheets.", icon: Table2 },
  { ...implementedNav.markdown, description: "Convert a Markdown table.", icon: FileText },
  { ...implementedNav.json, description: "Turn JSON into a table.", icon: FileJson },
];
const referenceLinks: NavItem[] = [
  { ...implementedNav.tags, description: "table, thead, tr, th, td.", icon: Tags },
  { ...implementedNav.attributes, description: "colspan, rowspan, and more.", icon: Code2 },
  { ...implementedNav.properties, description: "Borders, layout, and type.", icon: Code2 },
];
const learnLinks: NavItem[] = [
  { ...implementedNav.blog, description: "Guides for building tables.", icon: BookOpen },
  { href: implementedNav.faq.href, label: "Frequently Asked Questions", description: "Short answers about the generator.", icon: HelpCircle },
];

export function SiteHeader({ searchItems = [] }: { searchItems?: SearchItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const showGeneratorCta = pathname !== "/" && !pathname.startsWith("/convert");

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white" data-site-chrome>
      <div className="site-wrap flex h-16 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Primary">
            <Link
              href="/"
              className={cn(
                "relative rounded-md px-3 py-1.5 text-[13px] font-medium text-[#60646c] transition-colors duration-150 hover:bg-muted hover:text-foreground",
                pathname === "/" && "text-foreground after:absolute after:right-3 after:bottom-0.5 after:left-3 after:h-0.5 after:rounded-full after:bg-brand",
              )}
            >
              Generator
            </Link>
            <NavMenu label="Convert" items={convertLinks} active={pathname.startsWith("/convert")} />
            <NavMenu
              label="Reference"
              items={referenceLinks}
              active={pathname.startsWith("/tags") || pathname.startsWith("/attributes") || pathname.startsWith("/properties")}
            />
            <NavMenu label="Learn" items={learnLinks} active={pathname.startsWith("/blog") || pathname.startsWith("/faq")} />
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <SearchDialog items={searchItems} />
          {showGeneratorCta ? (
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/#generator">Open Generator →</Link>
            </Button>
          ) : null}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="size-11 lg:hidden" aria-label="Open menu">
                <Menu className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,20rem)] gap-0 p-0 pb-[env(safe-area-inset-bottom)]">
              <SheetHeader className="border-b border-border px-4 py-4 pr-14">
                <SheetTitle className="text-left">Menu</SheetTitle>
              </SheetHeader>
              <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-3 py-4">
                <SearchDialog items={searchItems} variant="menu" />
                <nav className="flex flex-col gap-5" aria-label="Mobile">
                  <MobileGroup title="Product" items={[implementedNav.generator, ...convertLinks]} pathname={pathname} onNavigate={() => setOpen(false)} />
                  <MobileGroup title="Reference" items={referenceLinks} pathname={pathname} onNavigate={() => setOpen(false)} />
                  <MobileGroup title="Learn" items={learnLinks} pathname={pathname} onNavigate={() => setOpen(false)} />
                </nav>
                {showGeneratorCta ? (
                  <Button asChild className="min-h-11 w-full">
                    <Link href="/#generator" onClick={() => setOpen(false)}>
                      Open Generator →
                    </Link>
                  </Button>
                ) : null}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function NavMenu({
  label,
  items,
  active,
}: {
  label: string;
  items: NavItem[];
  active?: boolean;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "relative inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-[13px] font-medium text-[#60646c] transition-colors duration-150 hover:bg-muted hover:text-foreground",
          active && "text-foreground after:absolute after:right-3 after:bottom-0.5 after:left-3 after:h-0.5 after:rounded-full after:bg-brand",
        )}
      >
        {label}
        <ChevronDown className="size-3.5 translate-y-px opacity-70" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72 min-w-72 p-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <DropdownMenuItem key={item.href} asChild className="items-start gap-2.5 py-2">
              <Link href={item.href}>
                {Icon ? (
                  <span className="mt-0.5 flex size-7 items-center justify-center rounded-md bg-brand-soft text-brand-dark">
                    <Icon className="size-3.5" />
                  </span>
                ) : null}
                <span className="flex min-w-0 flex-col">
                  <span className="text-[13px] font-medium text-foreground">{item.label}</span>
                  {item.description ? (
                    <span className="text-[12px] text-muted-foreground">{item.description}</span>
                  ) : null}
                </span>
              </Link>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileGroup({
  title,
  items,
  pathname,
  onNavigate,
}: {
  title: string;
  items: NavItem[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div>
      <p className="px-2 font-mono text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">{title}</p>
      <div className="mt-1 flex flex-col">
        {items.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex min-h-11 items-center rounded-md px-2 text-sm hover:bg-muted",
                active && "bg-brand-soft font-medium text-brand-dark",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
