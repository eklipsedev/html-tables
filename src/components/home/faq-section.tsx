import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/home/section-heading";
import type { FaqDoc } from "@/lib/content/types";

const homepageSlugs = [
  "is-the-html-table-generator-free",
  "can-i-paste-data-from-excel-or-google-sheets",
  "are-my-uploaded-files-stored-anywhere",
  "how-do-i-make-my-html-table-responsive",
  "can-i-use-generated-tables-in-webflow-or-wordpress",
  "can-i-export-html-without-css",
  "will-my-table-be-saved-if-i-close-my-browser",
];

function FaqRichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!match) return <span key={index}>{part}</span>;
        const href = match[2];
        const label = match[1];
        if (href.startsWith("/")) {
          return (
            <Link key={index} href={href}>
              {label}
            </Link>
          );
        }
        return (
          <a key={index} href={href} rel="noreferrer">
            {label}
          </a>
        );
      })}
    </>
  );
}

export function FaqSection({ faqs }: { faqs: FaqDoc[] }) {
  const items = homepageSlugs
    .map((slug) => faqs.find((item) => item.slug === slug))
    .filter((item): item is FaqDoc => Boolean(item));

  return (
    <section className="home-section">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions."
            description="Everything you need to know about creating and exporting HTML tables."
          />
          <Link href="/faq" className="mt-5 inline-flex text-[13px] font-medium text-brand-dark hover:underline">
            View all FAQs →
          </Link>
        </div>
        <Accordion type="single" collapsible className="border-t border-border" data-testid="homepage-faq">
          {items.map((item) => (
            <AccordionItem key={item.slug} value={item.slug} className="border-border">
              <AccordionTrigger className="w-full rounded-none py-4 text-[15px] font-medium hover:no-underline data-open:text-brand-dark">
                <span className="pr-2">{item.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-6 text-muted-foreground" data-testid={`faq-answer-${item.slug}`}>
                {item.body.map((block, index) =>
                  block.type === "paragraph" ? (
                    <p key={index}>
                      <FaqRichText text={block.text} />
                    </p>
                  ) : null,
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
