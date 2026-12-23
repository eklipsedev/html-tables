import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Table2, Tags } from "lucide-react";
import { ArticleThumb, articleThumbVariant } from "@/components/brand/illustrations";
import { implementedNav } from "@/lib/site";
import type { Article } from "@/lib/content/types";
import { readingTimeMinutes } from "@/lib/reading-time";

const resources = [
  {
    href: implementedNav.tags.href,
    title: "HTML Tags",
    description: "Explore the elements that give tables their structure.",
    icon: Table2,
  },
  {
    href: implementedNav.attributes.href,
    title: "HTML Attributes",
    description: "Learn how attributes control table structure and behavior.",
    icon: Tags,
  },
  {
    href: implementedNav.properties.href,
    title: "CSS Properties",
    description: "Customize the appearance, spacing and layout of HTML tables.",
    icon: Code2,
  },
  {
    href: implementedNav.blog.href,
    title: "HTML Table Guides",
    description: "Follow practical tutorials and real-world examples.",
    icon: BookOpen,
  },
];

export function RelatedResources({
  articles,
  omitHref,
}: {
  articles: Article[];
  omitHref?: string;
}) {
  return (
    <section className="pt-12 pb-4 md:pt-16 md:pb-6">
      <div>
        <p className="eyebrow">Keep learning</p>
        <h2 className="section-kicker max-w-xl text-[28px] font-semibold tracking-[-0.03em] md:text-[32px]">
          Continue exploring
        </h2>
      </div>
      <div className="mt-8 grid items-stretch gap-4 md:grid-cols-3">
        {(omitHref ? resources.filter((resource) => resource.href !== omitHref) : resources.slice(1))
          .slice(0, 3)
          .map((resource) => {
          const Icon = resource.icon;
          return (
            <Link
              key={resource.href}
              href={resource.href}
              className="group flex h-full items-start gap-3.5 rounded-lg border border-border bg-white p-5 motion-safe:transition-colors duration-150 hover:border-brand/50"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand-dark">
                <Icon className="size-5" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="flex items-start justify-between gap-2">
                  <span className="text-[17px] leading-6 font-semibold tracking-tight">{resource.title}</span>
                  <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground group-hover:text-brand-dark" />
                </span>
                <span className="mt-1.5 text-[13px] leading-5 text-muted-foreground">{resource.description}</span>
              </span>
            </Link>
          );
        })}
      </div>
      {articles.length > 0 ? (
        <div className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h3 className="text-[20px] font-semibold tracking-tight">Recommended guides</h3>
            <Link href="/blog" className="text-[13px] font-medium text-brand-dark hover:underline">
              View all guides →
            </Link>
          </div>
          <div className="mt-7 grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <article
                key={article.slug}
                className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-white"
              >
                <ArticleThumb variant={articleThumbVariant(article.slug)} />
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">Guide</p>
                  <h3 className="mt-2 text-[18px] font-semibold tracking-tight">
                    <Link href={`/blog/${article.slug}`} className="hover:underline">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{article.description}</p>
                  <p className="mt-auto pt-4 text-[13px] text-muted-foreground">{readingTimeMinutes(article)} min read</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
