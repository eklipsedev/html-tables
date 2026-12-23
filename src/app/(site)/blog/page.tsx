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

const DESCRIPTION =
  "Practical HTML table guides covering semantic markup, CSS, accessibility, sticky headers, borders, and using the generator.";

export const metadata = createMetadata({
  title: "HTML Table Guides and Tutorials",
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
          {articles.length === 0 ? (
            <div className="mt-6 rounded-lg border border-border bg-white p-6" data-testid="blog-empty">
              <h3 className="text-base font-semibold">Guides are being published</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                There are no published articles in the content library yet. Existing HTML Tables guides will
                appear here after they are migrated into Sanity and published. The generator, converters, and
                HTML reference pages remain available.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/#generator">Open Table Generator →</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/tags">Explore HTML tags</Link>
                </Button>
              </div>
            </div>
          ) : (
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
          )}
        </section>
      </div>
      <HomeCta
        heading="Put your knowledge into practice."
        text="Use what you've learned to create a responsive HTML table in minutes."
      />
    </main>
  );
}
