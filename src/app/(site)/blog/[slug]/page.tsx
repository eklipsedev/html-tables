import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article/article-body";
import { ArticleMeta } from "@/components/article/article-meta";
import { ArticlePager } from "@/components/article/article-pager";
import { ArticlePromoCard } from "@/components/article/article-promo";
import { AuthorBio } from "@/components/article/author-bio";
import { GuideSidebar } from "@/components/article/guide-sidebar";
import { portableHeadings } from "@/components/article/portable-text";
import { ArticleCard } from "@/components/content/article-card";
import { EditorialLayout } from "@/components/content/editorial-layout";
import { Breadcrumbs } from "@/components/docs/breadcrumbs";
import { MobileDocNavSlot } from "@/components/docs/mobile-doc-nav";
import { HomeCta } from "@/components/home/home-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { adjacentArticles, relatedArticles } from "@/lib/content/article-relations";
import { articleEyebrow, resolveArticleCta, resolveArticlePromo } from "@/lib/content/article-taxonomy";
import { getArticle, getArticles } from "@/lib/content/provider";
import { readingTimeMinutes } from "@/lib/reading-time";
import { createMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/site";

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return createMetadata({
    title: `${article.title} — HTML Tables`,
    description: article.description,
    path: `/blog/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt || undefined,
    modifiedTime: article.updatedAt || article.publishedAt || undefined,
    authors: article.author ? [article.author] : undefined,
    image: article.featuredImageUrl,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, articles] = await Promise.all([getArticle(slug), getArticles()]);
  if (!article) notFound();

  const headings = article.portableBody?.length
    ? portableHeadings(article.portableBody)
    : article.body.flatMap((block) =>
        block.type === "heading" ? [{ id: block.id, text: block.text, level: block.level }] : [],
      );
  const minutes = readingTimeMinutes(article);
  const currentHref = `/blog/${article.slug}`;
  const { previous, next } = adjacentArticles(article, articles);
  const related = relatedArticles(article, articles, {
    exclude: [previous?.slug ?? "", next?.slug ?? ""].filter(Boolean),
  });
  const cta = resolveArticleCta(article);
  const promo = resolveArticlePromo(article);
  const published = article.publishedAt || undefined;
  const modified = article.updatedAt || published;

  return (
    <main className="flex w-full flex-1 flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.description,
          datePublished: published,
          dateModified: modified,
          author: article.author ? { "@type": "Person", name: article.author } : undefined,
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_ORIGIN },
          image: article.featuredImageUrl,
          mainEntityOfPage: `${SITE_ORIGIN}${currentHref}`,
          url: `${SITE_ORIGIN}${currentHref}`,
        }}
      />
      <EditorialLayout
        browseLabel="Browse guides"
        toc={headings}
        promo={<ArticlePromoCard promo={promo} />}
        sidebar={<GuideSidebar articles={articles} currentHref={currentHref} />}
      >
        <article>
          <Breadcrumbs
            compactLast
            items={[
              { label: "Home", href: "/" },
              { label: "Blog and Guides", href: "/blog" },
              { label: article.title },
            ]}
          />
          <p className="eyebrow mt-5">{articleEyebrow(article)}</p>
          <h1 className="mt-2 text-[28px] leading-[1.2] font-bold tracking-[-0.03em] text-foreground sm:text-[32px] md:text-[42px]">
            {article.title}
          </h1>
          <p className="mt-3 max-w-[72ch] text-[17px] leading-7 text-muted-foreground md:text-[18px]">{article.description}</p>
          <ArticleMeta
            name={article.author}
            image={article.authorImage}
            publishedAt={article.publishedAt}
            updatedAt={article.updatedAt}
            minutes={minutes}
            path={currentHref}
          />
          <MobileDocNavSlot />
          <ArticleBody blocks={article.body} article={article} />
          <AuthorBio article={article} />
          <ArticlePager previous={previous} next={next} />
        </article>
      </EditorialLayout>
      {related.length > 0 ? (
        <div className="editorial-wrap pb-4">
          <section className="border-t border-border pt-12 pb-10 md:pt-16">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">Keep learning</p>
                <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.03em] md:text-[32px]">Continue reading</h2>
              </div>
              <Link href="/blog" className="text-[13px] font-medium text-brand-dark hover:underline">
                View all guides →
              </Link>
            </div>
            <div className="mt-7 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </section>
        </div>
      ) : null}
      <HomeCta
        heading={cta.heading}
        text={cta.text}
        primaryLabel={cta.primaryLabel}
        primaryHref={cta.primaryHref}
        secondaryLabel={cta.secondaryLabel}
        secondaryHref={cta.secondaryHref}
      />
    </main>
  );
}
