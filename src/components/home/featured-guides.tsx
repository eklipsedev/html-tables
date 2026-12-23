import Link from "next/link";
import { ArticleThumb, articleThumbVariant } from "@/components/brand/illustrations";
import { SectionHeading } from "@/components/home/section-heading";
import type { Article } from "@/lib/content/types";
import { readingTimeMinutes } from "@/lib/reading-time";

export function FeaturedGuides({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;
  const single = articles.length === 1;

  return (
    <section className="home-section">
      <SectionHeading
        eyebrow="Learn"
        title="Learn more about HTML tables."
        action={
          <Link href="/blog" className="text-[13px] font-medium text-brand-dark hover:underline">
            View all guides →
          </Link>
        }
      />
      <div className={single ? "section-body" : "section-body grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5"}>
        {articles.map((article) => (
          <article
            key={article.slug}
            className={
              single
                ? "overflow-hidden rounded-lg border border-border bg-white md:grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
                : "flex h-full flex-col overflow-hidden rounded-lg border border-border bg-white transition-colors duration-150 hover:border-brand/40"
            }
          >
            <ArticleThumb variant={articleThumbVariant(article.slug)} />
            <div className="flex flex-1 flex-col p-5 md:p-6">
              <p className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">Guide</p>
              <h3 className="mt-2 text-[18px] font-semibold tracking-tight">
                <Link href={`/blog/${article.slug}`} className="hover:underline">
                  {article.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{article.description}</p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-[13px]">
                <span className="text-muted-foreground">{readingTimeMinutes(article)} min read</span>
                <Link href={`/blog/${article.slug}`} className="font-medium text-brand-dark hover:underline">
                  Read guide
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
