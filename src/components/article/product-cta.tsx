import Link from "next/link";
import { Table2 } from "lucide-react";
import { MiniTableDiagram } from "@/components/docs/mini-table-diagram";
import { cn } from "cn";

export function ProductCta({
  heading = "Build this table visually",
  text = "Create a table using our free HTML Table Generator, customize its appearance, and copy the finished HTML and CSS.",
  href = "/#generator",
  label = "Open Table Generator →",
  compact = false,
}: {
  heading?: string;
  text?: string;
  href?: string;
  label?: string;
  compact?: boolean;
}) {
  return (
    <aside className={cn("article-product-cta", compact && "article-product-cta--compact")} data-testid="product-cta">
      <span className="article-product-cta__icon" aria-hidden="true">
        {compact ? <Table2 className="size-5" /> : <MiniTableDiagram highlight="table" className="w-[72px]" />}
      </span>
      <div className="min-w-0">
        <p className="article-product-cta__title">{heading}</p>
        <p className="article-product-cta__text">{text}</p>
        <Link href={href} className="article-product-cta__action">
          {label}
        </Link>
      </div>
    </aside>
  );
}
