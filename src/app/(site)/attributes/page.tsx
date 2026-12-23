import Link from "next/link";
import { CollectionHero } from "@/components/content/collection-hero";
import { DirectoryCard } from "@/components/content/directory-card";
import { RelatedResources } from "@/components/docs/related-resources";
import { HomeCta } from "@/components/home/home-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { selectTagsLandingGuides } from "@/lib/content/featured";
import { getArticles } from "@/lib/content/provider";
import { htmlAttributes } from "@/lib/content/reference";
import { createMetadata } from "@/lib/seo";
import { implementedNav, SITE_ORIGIN } from "@/lib/site";

const DESCRIPTION = "Control how table cells span rows and columns. See syntax, examples, and how attributes work with semantic HTML tables.";

export const metadata = createMetadata({
  title: "HTML Table Attributes — colspan, rowspan, and more | HTML Tables",
  description: DESCRIPTION,
  path: "/attributes",
});

export default async function AttributesIndexPage() {
  const articles = selectTagsLandingGuides(await getArticles());

  return (
    <main className="flex w-full flex-1 flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "HTML Table Attributes",
          url: `${SITE_ORIGIN}/attributes`,
          description: DESCRIPTION,
        }}
      />
      <CollectionHero
        crumbs={[{ label: "Home", href: "/" }, { label: "HTML Attributes" }]}
        eyebrow="Developer reference"
        title="HTML Table Attributes"
        token="colspan"
        description={
          <>
            Explore the {htmlAttributes.length} HTML attributes that change how table cells occupy the grid.
          </>
        }
        actions={
          <>
            <Button asChild>
              <Link href="/#generator">Open Table Generator →</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={implementedNav.tags.href}>Explore Tags</Link>
            </Button>
          </>
        }
      />
      <div className="editorial-wrap">
        <section className="border-t border-border pt-14 pb-4 md:pt-16 md:pb-6">
          <p className="eyebrow">Directory</p>
          <h2 className="section-kicker max-w-xl text-[28px] font-semibold tracking-[-0.03em] md:text-[32px]">
            Cell spanning attributes
          </h2>
          <p className="section-lede max-w-2xl text-base leading-7 text-muted-foreground">
            Use these attributes on th and td to merge cells without breaking the table grid.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:gap-5">
            {htmlAttributes.map((item) => (
              <DirectoryCard
                key={item.slug}
                href={`/attributes/${item.slug}`}
                kicker={item.slug}
                title={item.title}
                description={item.description}
                testId={`attribute-card-${item.slug}`}
              />
            ))}
          </div>
        </section>
        <RelatedResources articles={articles} omitHref={implementedNav.attributes.href} />
      </div>
      <HomeCta heading="Build more capable tables." text="Apply attributes in the generator and copy semantic HTML you can paste into your site." />
    </main>
  );
}
