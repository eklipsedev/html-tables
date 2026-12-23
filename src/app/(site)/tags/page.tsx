import Link from "next/link";
import { TagsIntroArt } from "@/components/brand/illustrations";
import { Breadcrumbs } from "@/components/docs/breadcrumbs";
import { ReferenceElementCard } from "@/components/docs/reference-element-card";
import { RelatedResources } from "@/components/docs/related-resources";
import { TableAnatomy } from "@/components/docs/table-anatomy";
import { HomeCta } from "@/components/home/home-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { selectTagsLandingGuides } from "@/lib/content/featured";
import { getArticles, getTagPages } from "@/lib/content/provider";
import { groupTagsByCategory } from "@/lib/content/tag-catalog";
import { createMetadata } from "@/lib/seo";
import { implementedNav, SITE_ORIGIN } from "@/lib/site";

const TAGS_DESCRIPTION =
  "Discover the HTML elements that make up a table. Explore their syntax, see live examples, and learn how they work together.";

export const metadata = createMetadata({
  title: "HTML Table Tags — Complete Element Reference | HTML Tables",
  description: TAGS_DESCRIPTION,
  path: "/tags",
});

export default async function TagsIndexPage() {
  const [articles, tagPages] = await Promise.all([getArticles(), getTagPages()]);
  const groups = groupTagsByCategory(tagPages);
  const relatedArticles = selectTagsLandingGuides(articles);
  const elementCount = tagPages.length;

  return (
    <main className="flex w-full flex-1 flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "HTML Table Tags",
          url: `${SITE_ORIGIN}/tags`,
          description: TAGS_DESCRIPTION,
        }}
      />
      <div className="editorial-wrap pt-8 pb-2 md:pt-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "HTML Tags" }]} />
        <section className="relative mt-6 min-h-[9.5rem] overflow-hidden pb-2 md:pr-[min(36%,18rem)]">
          <TagsIntroArt />
          <p className="eyebrow">Developer reference</p>
          <h1 className="mt-2 max-w-2xl text-[32px] leading-tight font-semibold tracking-[-0.03em] md:text-[38px]">
            HTML Table Tags
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-6 text-muted-foreground md:text-base">
            Discover the {elementCount} HTML elements that make up a table. Explore their syntax, see live examples, and
            learn how they work together.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/#generator">Open Table Generator →</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={implementedNav.attributes.href}>Explore Attributes</Link>
            </Button>
          </div>
        </section>
      </div>
      <div className="editorial-wrap">
        <section className="border-t border-border pt-14 pb-4 md:pt-16 md:pb-6">
          <p className="eyebrow">Interactive diagram</p>
          <h2 className="section-kicker max-w-xl text-[28px] font-semibold tracking-[-0.03em] md:text-[32px]">
            Anatomy of an HTML table
          </h2>
          <p className="section-lede max-w-2xl text-base leading-7 text-muted-foreground">
            Select an element to see how it contributes to the structure of an HTML table.
          </p>
          <div className="mt-8">
            <TableAnatomy summaries={Object.fromEntries(tagPages.map((item) => [item.slug, item.definition]))} />
          </div>
        </section>
        <section className="border-t border-border pt-14 pb-4 md:pt-16 md:pb-6">
          <p className="eyebrow">Directory</p>
          <h2 className="section-kicker max-w-xl text-[28px] font-semibold tracking-[-0.03em] md:text-[32px]">
            Explore HTML table elements
          </h2>
          <div className="mt-8 space-y-8 md:space-y-10">
            {groups.map(({ category, items }) => (
              <div key={category.id}>
                <h3 className="flex items-baseline gap-3 text-[15px] font-medium text-foreground">
                  <span>{category.label}</span>
                  <span className="h-px min-w-8 flex-1 bg-border" aria-hidden="true" />
                  <span className="shrink-0 text-[13px] font-normal text-muted-foreground">
                    {items.length} {items.length === 1 ? "element" : "elements"}
                  </span>
                </h3>
                <div
                  className={
                    items.length === 2
                      ? "mt-4 grid gap-4 sm:grid-cols-2 md:gap-5"
                      : "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5"
                  }
                >
                  {items.map((item) => (
                    <ReferenceElementCard
                      key={item.slug}
                      slug={item.slug}
                      displayName={item.displayName}
                      summary={item.directorySummary || item.definition}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <RelatedResources articles={relatedArticles} />
      </div>
      <HomeCta
        heading="Put your knowledge into practice."
        text="Use what you've learned to create a responsive HTML table in minutes."
      />
    </main>
  );
}
