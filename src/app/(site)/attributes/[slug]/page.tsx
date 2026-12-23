import { notFound } from "next/navigation";
import { EditorialLayout } from "@/components/content/editorial-layout";
import { ReferenceArticle } from "@/components/content/reference-article";
import { ReferenceNav } from "@/components/docs/reference-nav";
import { HomeCta } from "@/components/home/home-cta";
import { getHtmlAttribute, htmlAttributes } from "@/lib/content/reference";
import { createMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return htmlAttributes.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getHtmlAttribute(slug);
  if (!doc) return {};
  return createMetadata({
    title: `${doc.title} — HTML Tables`,
    description: doc.description,
    path: `/attributes/${doc.slug}`,
  });
}

export default async function AttributePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getHtmlAttribute(slug);
  if (!doc) notFound();
  const currentHref = `/attributes/${doc.slug}`;

  return (
    <main className="flex w-full flex-1 flex-col">
      <EditorialLayout
        browseLabel="Browse HTML Attributes"
        sidebar={
          <ReferenceNav
            indexHref="/attributes"
            indexLabel="All HTML Attributes"
            ariaLabel="HTML attributes"
            currentHref={currentHref}
            items={htmlAttributes.map((item) => ({
              href: `/attributes/${item.slug}`,
              label: item.slug,
              slug: item.slug,
            }))}
          />
        }
      >
        <ReferenceArticle
          kicker="HTML attribute"
          title={doc.title}
          description={doc.description}
          body={doc.body}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "HTML Attributes", href: "/attributes" },
            { label: doc.slug },
          ]}
        />
      </EditorialLayout>
      <HomeCta heading="Build more capable tables." text="Apply attributes in the generator and copy semantic HTML you can paste into your site." />
    </main>
  );
}
