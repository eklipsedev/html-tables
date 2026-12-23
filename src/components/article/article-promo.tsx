import Link from "next/link";
import { MiniTableDiagram } from "@/components/docs/mini-table-diagram";
import type { ArticlePromo } from "@/lib/content/article-taxonomy";

export function ArticlePromoCard({ promo }: { promo: ArticlePromo }) {
  return (
    <div className="rounded-lg border border-border bg-white p-4" data-testid="article-promo">
      {promo.kind === "generator" ? (
        <div className="mb-3 flex justify-center">
          <MiniTableDiagram highlight="table" className="w-[96px]" />
        </div>
      ) : null}
      <p className="text-sm font-semibold">{promo.heading}</p>
      <p className="mt-1 text-[13px] leading-5 text-muted-foreground">{promo.text}</p>
      <Link href={promo.href} className="mt-3 inline-flex text-[13px] font-medium text-brand-dark hover:underline">
        {promo.label}
      </Link>
    </div>
  );
}
