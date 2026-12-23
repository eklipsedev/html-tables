import { notFound } from "next/navigation";
import { DocsLayout } from "@/components/docs/docs-layout";
import { TagDoc, tagToc } from "@/components/docs/tag-doc";
import { HomeCta } from "@/components/home/home-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { getArticles, getPublishedTagPage, getTagPages } from "@/lib/content/provider";
import { adjacentTags, formatTagName } from "@/lib/content/tag-catalog";
import { tagPages } from "@/lib/content/tag-docs";
import { tagTechArticleJsonLd } from "@/lib/json-ld";
import { createMetadata, tagMetaDescription } from "@/lib/seo";

export function generateStaticParams() {
  return tagPages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = (await getPublishedTagPage(slug)) ?? null;
  if (!doc) return {};
  return createMetadata({
    title: `HTML ${formatTagName(doc.slug)} Tag — Definition, Syntax & Examples | HTML Tables`,
    description: tagMetaDescription(doc),
    path: `/tags/${doc.slug}`,
  });
}

export default async function TagPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [doc, publishedTags, articles] = await Promise.all([getPublishedTagPage(slug), getTagPages(), getArticles()]);
  if (!doc) notFound();

  const published = publishedTags.map((item) => item.slug);
  const { previous, next } = adjacentTags(doc.slug, publishedTags);
  const relatedArticles = articles.filter((article) => doc.relatedArticleSlugs.includes(article.slug));

  return (
    <main className="flex w-full flex-1 flex-col">
      <JsonLd data={tagTechArticleJsonLd(doc)} />
      <DocsLayout sidebarItems={publishedTags} activeSlug={doc.slug} currentHref={`/tags/${doc.slug}`} toc={tagToc(doc, relatedArticles.length)}>
        <TagDoc
          doc={doc}
          publishedSlugs={published}
          previous={previous}
          next={next}
          articles={relatedArticles}
        />
      </DocsLayout>
      <HomeCta />
    </main>
  );
}
