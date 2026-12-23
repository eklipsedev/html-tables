import { notFound } from "next/navigation";
import { EditorialLayout } from "@/components/content/editorial-layout";
import { ReferenceArticle } from "@/components/content/reference-article";
import { ReferenceNav } from "@/components/docs/reference-nav";
import { HomeCta } from "@/components/home/home-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs, getFaq } from "@/lib/content/reference";
import { faqAnswerText, faqPageJsonLd } from "@/lib/json-ld";
import { createMetadata, faqMetaDescription } from "@/lib/seo";
import { SITE_ORIGIN } from "@/lib/site";

export function generateStaticParams() {
  return faqs.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getFaq(slug);
  if (!doc) return {};
  return createMetadata({
    title: `${doc.question} — HTML Tables`,
    description: faqMetaDescription(doc),
    path: `/faq/${doc.slug}`,
  });
}

export default async function FaqPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getFaq(slug);
  if (!doc) notFound();
  const currentHref = `/faq/${doc.slug}`;

  return (
    <main className="flex w-full flex-1 flex-col">
      <JsonLd
        data={faqPageJsonLd(
          [{ question: doc.question, answer: faqAnswerText(doc) }],
          `${SITE_ORIGIN}${currentHref}`,
        )}
      />
      <EditorialLayout
        browseLabel="Browse FAQ"
        sidebar={
          <ReferenceNav
            indexHref="/faq"
            indexLabel="All questions"
            ariaLabel="Frequently asked questions"
            currentHref={currentHref}
            more={false}
            items={faqs.map((item) => ({
              href: `/faq/${item.slug}`,
              label: item.question,
            }))}
          />
        }
      >
        <ReferenceArticle
          kicker="FAQ"
          title={doc.question}
          description={doc.description}
          body={doc.body}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "FAQ", href: "/faq" },
            { label: doc.question },
          ]}
        />
      </EditorialLayout>
      <HomeCta
        heading="Put your knowledge into practice."
        text="Build, style, and export a table in the browser — no account required."
      />
    </main>
  );
}
