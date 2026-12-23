import Link from "next/link";
import { ArrowRight, FileJson, FileSpreadsheet, FileText, Table2 } from "lucide-react";
import type { ComponentType } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { StartFromScratchCard } from "@/components/home/start-from-scratch-card";
import { implementedNav } from "@/lib/site";

const tools: Array<{
  href: string;
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
}> = [
  {
    href: implementedNav.csv.href,
    title: "CSV to HTML",
    description: "Transform CSV files into clean, customizable HTML tables.",
    icon: FileText,
  },
  {
    href: implementedNav.excel.href,
    title: "Excel to HTML",
    description: "Paste a spreadsheet range or import a CSV exported from Excel.",
    icon: FileSpreadsheet,
  },
  {
    href: implementedNav.sheets.href,
    title: "Google Sheets to HTML",
    description: "Copy and paste your Google Sheets data directly into a table.",
    icon: Table2,
  },
  {
    href: implementedNav.json.href,
    title: "JSON to HTML",
    description: "Convert structured JSON data into readable HTML tables.",
    icon: FileJson,
  },
  {
    href: implementedNav.markdown.href,
    title: "Markdown to HTML",
    description: "Transform Markdown tables into semantic HTML.",
    icon: FileText,
  },
];

export function ConversionTools() {
  return (
    <section className="home-section">
      <SectionHeading
        eyebrow="More tools"
        title="Convert your data into HTML."
        description="Bring your data from the tools you already use."
      />
      <div className="section-body grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.href + tool.title}
              href={tool.href}
              className="group flex h-full gap-3.5 rounded-lg border border-border bg-white p-4 transition-colors duration-150 hover:border-brand/50 hover:shadow-[0_0_0_1px_rgb(239_68_68_/_0.12)] sm:p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand-dark">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[18px] font-semibold tracking-tight">{tool.title}</span>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand-dark" />
                </span>
                <span className="mt-1 block text-[13px] leading-5 text-muted-foreground">{tool.description}</span>
              </span>
            </Link>
          );
        })}
        <StartFromScratchCard />
      </div>
    </section>
  );
}
