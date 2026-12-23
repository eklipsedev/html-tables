import Link from "next/link";
import { CollectionHero } from "@/components/content/collection-hero";
import { DirectoryCard } from "@/components/content/directory-card";
import { HomeCta } from "@/components/home/home-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { getArticles } from "@/lib/content/provider";
import { readingTimeMinutes } from "@/lib/reading-time";
import { createMetadata } from "@/lib/seo";
import { implementedNav, SITE_ORIGIN } from "@/lib/site";

const DESCRIPTION = "Practical guides for creating semantic, accessible, and well-styled HTML tables.";

export const metadata = createMetadata({
  title: "Blog — HTML Tables",
  description: DESCRIPTION,
  path: "/blog",
});

export default async function BlogPage() {
  const articles = await getArticles();

  return (
    <main className="flex w-full flex-1 flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Blog and Guides",
          url: `${SITE_ORIGIN}/blog`,
          description: DESCRIPTION,
        }}
      />
      <CollectionHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog and Guides" }]}
        eyebrow="Learn"
        title="Blog and Guides"
        token="HTML"
        description={
          <>
            {articles.length} articles on HTML table structure, CSS, accessibility, and the generator.
          </>
        }
        actions={
          <>
            <Button asChild>
              <Link href="/#generator">Open Table Generator →</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={implementedNav.faq.href}>View FAQ</Link>
            </Button>
          </>
        }
      />
      <div className="editorial-wrap">
        <section className="border-t border-border pt-14 pb-16 md:pt-16 md:pb-20">
          <div className="flex items-baseline gap-3">
            <h2 className="text-[15px] font-medium">All guides</h2>
            <span className="h-px min-w-8 flex-1 bg-border" aria-hidden="true" />
            <span className="text-[13px] text-muted-foreground">
              {articles.length} {articles.length === 1 ? "article" : "articles"}
            </span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
            {articles.map((article) => (
              <DirectoryCard
                key={article.slug}
                href={`/blog/${article.slug}`}
                kicker={`${readingTimeMinutes(article)} min read`}
                title={article.title}
                description={article.description}
                action="Read guide →"
                mono={false}
                testId={`article-card-${article.slug}`}
              />
            ))}
          </div>
        </section>
      </div>
      <HomeCta
        heading="Put your knowledge into practice."
        text="Use what you've learned to create a responsive HTML table in minutes."
      />
    </main>
  );
}
