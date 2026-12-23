import Link from "next/link";
import { CollectionHero } from "@/components/content/collection-hero";
import { DirectoryCard } from "@/components/content/directory-card";
import { RelatedResources } from "@/components/docs/related-resources";
import { HomeCta } from "@/components/home/home-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { selectTagsLandingGuides } from "@/lib/content/featured";
import { getArticles } from "@/lib/content/provider";
import { cssProperties } from "@/lib/content/reference";
import { createMetadata } from "@/lib/seo";
import { implementedNav, SITE_ORIGIN } from "@/lib/site";

const DESCRIPTION =
  "CSS properties commonly used to style HTML tables, including background-color, font-size, vertical-align, and white-space, with examples you can copy.";

export const metadata = createMetadata({
  title: "CSS Properties for HTML Tables | HTML Tables",
  description: DESCRIPTION,
  path: "/properties",
});

export default async function PropertiesPage() {
  const articles = selectTagsLandingGuides(await getArticles());

  return (
    <main className="flex w-full flex-1 flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "CSS Properties for HTML Tables",
          url: `${SITE_ORIGIN}/properties`,
          description: DESCRIPTION,
        }}
      />
      <CollectionHero
        crumbs={[{ label: "Home", href: "/" }, { label: "CSS Properties" }]}
        eyebrow="Developer reference"
        title="CSS Properties"
        description={
          <>
            Review {cssProperties.length} CSS properties that control how HTML tables look and behave.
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
            Table styling properties
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
            {cssProperties.map((item) => (
              <DirectoryCard
                key={item.slug}
                href={`/properties/${item.slug}`}
                kicker={item.slug}
                title={item.title}
                description={item.description}
                testId={`property-card-${item.slug}`}
              />
            ))}
          </div>
        </section>
        <RelatedResources articles={articles} omitHref={implementedNav.properties.href} />
      </div>
      <HomeCta heading="See your styles in action." text="Adjust colors, type, and layout in the generator, then copy CSS you can keep in your project." />
    </main>
  );
}
