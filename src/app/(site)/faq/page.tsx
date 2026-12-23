import Link from "next/link";
import { CollectionHero } from "@/components/content/collection-hero";
import { DirectoryCard } from "@/components/content/directory-card";
import { HomeCta } from "@/components/home/home-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/content/reference";
import { faqAnswerText, faqPageJsonLd } from "@/lib/json-ld";
import { createMetadata } from "@/lib/seo";
import { implementedNav, SITE_ORIGIN } from "@/lib/site";

const DESCRIPTION =
  "Answers about the free HTML table generator, pasting spreadsheet data, browser-only privacy, and when HTML tables are the right markup.";

export const metadata = createMetadata({
  title: "FAQ — Generator, Privacy, and When to Use Tables",
  description: DESCRIPTION,
  path: "/faq",
});

export default function FaqIndexPage() {
  return (
    <main className="flex w-full flex-1 flex-col">
      <JsonLd
        data={faqPageJsonLd(
          faqs.map((item) => ({ question: item.question, answer: faqAnswerText(item) })),
          `${SITE_ORIGIN}/faq`,
        )}
      />
      <CollectionHero
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
        eyebrow="Learn"
        title="Frequently asked questions"
        description={
          <>
            {faqs.length} concise answers about HTML tables, the generator, and keeping your data in the browser.
          </>
        }
        actions={
          <>
            <Button asChild>
              <Link href="/#generator">Open Table Generator →</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={implementedNav.blog.href}>View guides</Link>
            </Button>
          </>
        }
      />
      <div className="editorial-wrap">
        <section className="border-t border-border pt-10 pb-12 md:pt-16 md:pb-20">
          <div className="flex items-baseline gap-3">
            <h2 className="text-[15px] font-medium">All questions</h2>
            <span className="h-px min-w-8 flex-1 bg-border" aria-hidden="true" />
            <span className="text-[13px] text-muted-foreground">
              {faqs.length} {faqs.length === 1 ? "question" : "questions"}
            </span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 md:gap-5">
            {faqs.map((item) => (
              <DirectoryCard
                key={item.slug}
                href={`/faq/${item.slug}`}
                title={item.question}
                description={item.description}
                action="Read answer →"
                testId={`faq-card-${item.slug}`}
              />
            ))}
          </div>
        </section>
      </div>
      <HomeCta
        heading="Put your knowledge into practice."
        text="Build, style, and export a table in the browser — no account required."
      />
    </main>
  );
}
