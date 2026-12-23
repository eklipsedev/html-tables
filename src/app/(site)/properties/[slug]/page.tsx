import { notFound } from "next/navigation";
import { EditorialLayout } from "@/components/content/editorial-layout";
import { ReferenceArticle } from "@/components/content/reference-article";
import { ReferenceNav } from "@/components/docs/reference-nav";
import { HomeCta } from "@/components/home/home-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { cssProperties, getCssProperty } from "@/lib/content/reference";
import { referenceTechArticleJsonLd } from "@/lib/json-ld";
import { createMetadata, referenceMetaDescription } from "@/lib/seo";

export function generateStaticParams() {
  return cssProperties.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getCssProperty(slug);
  if (!doc) return {};
  return createMetadata({
    title: `${doc.title} — HTML Tables`,
    description: referenceMetaDescription(doc),
    path: `/properties/${doc.slug}`,
  });
}

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getCssProperty(slug);
  if (!doc) notFound();
  const currentHref = `/properties/${doc.slug}`;

  return (
    <main className="flex w-full flex-1 flex-col">
      <JsonLd data={referenceTechArticleJsonLd(doc, currentHref)} />
      <EditorialLayout
        browseLabel="Browse CSS Properties"
        sidebar={
          <ReferenceNav
            indexHref="/properties"
            indexLabel="All CSS Properties"
            ariaLabel="CSS properties"
            currentHref={currentHref}
            items={cssProperties.map((item) => ({
              href: `/properties/${item.slug}`,
              label: item.slug,
              slug: item.slug,
            }))}
          />
        }
      >
        <ReferenceArticle
          kicker="CSS property"
          title={doc.title}
          description={doc.description}
          body={doc.body}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "CSS Properties", href: "/properties" },
            { label: doc.slug },
          ]}
        />
      </EditorialLayout>
      <HomeCta heading="See your styles in action." text="Adjust colors, type, and layout in the generator, then copy CSS you can keep in your project." />
    </main>
  );
}
