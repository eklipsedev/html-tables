import Link from "next/link";
import { ArticleThumb, articleThumbVariant } from "@/components/brand/illustrations";
import type { Article } from "@/lib/content/types";
import { readingTimeMinutes } from "@/lib/reading-time";
import { articleEyebrow } from "@/lib/content/article-taxonomy";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-white transition-colors duration-150 hover:border-brand/40">
      <ArticleThumb variant={articleThumbVariant(article.slug)} />
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">{articleEyebrow(article)}</p>
        <h3 className="mt-2 text-[18px] font-semibold tracking-tight">
          <Link href={`/blog/${article.slug}`} className="hover:underline">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{article.description}</p>
        <p className="mt-auto pt-4 text-[13px] text-muted-foreground">{readingTimeMinutes(article)} min read</p>
      </div>
    </article>
  );
}
