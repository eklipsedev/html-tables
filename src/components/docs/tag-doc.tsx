import { CompactReferenceCard } from "@/components/docs/reference-element-card";
import { Breadcrumbs } from "@/components/docs/breadcrumbs";
import { MobileDocNavSlot } from "@/components/docs/mobile-doc-nav";
import { CommonMistakeBlock } from "@/components/docs/common-mistake";
import { DocCallout } from "@/components/docs/doc-callout";
import { HighlightedCode } from "@/components/docs/highlighted-code";
import { InlineTag, TagList } from "@/components/docs/inline-tag";
import { InteractiveCodeExample } from "@/components/docs/interactive-code-example";
import { PrevNextNav } from "@/components/docs/prev-next";
import { TableAnatomy } from "@/components/docs/table-anatomy";
import { formatTagName, TAG_DISPLAY_NAMES, TAG_SUMMARIES, type TagSlug } from "@/lib/content/tag-catalog";
import type { Article, TagPageDoc } from "@/lib/content/types";
import Link from "next/link";
import { ArticleThumb, articleThumbVariant } from "@/components/brand/illustrations";

export function tagToc(doc: TagPageDoc, articleCount = 0) {
  const items = [
    { id: "definition", text: "Definition" },
    { id: "live-example", text: "Live example" },
    { id: "syntax", text: "Syntax" },
    { id: "usage", text: "Usage" },
    { id: "permitted-elements", text: "Permitted elements" },
    doc.attributes.length ? { id: "attributes", text: "Attributes" } : null,
    doc.cssNotes ? { id: "styling-with-css", text: "Styling with CSS" } : null,
    doc.accessibility ? { id: "accessibility", text: "Accessibility" } : null,
    doc.mistakes.length ? { id: "common-mistakes", text: "Common mistakes" } : null,
    doc.relatedSlugs.length ? { id: "related-elements", text: "Related elements" } : null,
    articleCount > 0 ? { id: "related-guides", text: "Related guides" } : null,
  ];
  return items.filter((item): item is { id: string; text: string } => Boolean(item));
}

export async function TagDoc({
  doc,
  publishedSlugs,
  previous,
  next,
  articles,
}: {
  doc: TagPageDoc;
  publishedSlugs: string[];
  previous: { slug: string } | null;
  next: { slug: string } | null;
  articles: Article[];
}) {
  const hrefFor = (slug: string) => (publishedSlugs.includes(slug) ? `/tags/${slug}` : null);
  const current = TAG_SUMMARIES[doc.slug as TagSlug] ? (doc.slug as TagSlug) : undefined;

  return (
    <article className="text-[15px] leading-7 text-secondary-foreground">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "HTML Tags", href: "/tags" },
          { label: formatTagName(doc.slug) },
        ]}
      />
      <p className="eyebrow mt-5">HTML element</p>
      <h1 className="mt-2 text-[28px] leading-tight font-semibold tracking-[-0.03em] sm:text-[32px] md:text-[38px]">
        <span className="sr-only">{`HTML ${doc.slug} tag`}</span>
        <span aria-hidden="true">
          HTML <span className="font-mono text-brand-dark">{formatTagName(doc.slug)}</span> Tag
        </span>
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
        {doc.directorySummary || TAG_SUMMARIES[doc.slug as TagSlug] || doc.definition}
      </p>
      <MobileDocNavSlot />

      <section id="definition" className="scroll-mt-24 mt-10">
        <h2 className="text-[22px] font-semibold tracking-tight text-foreground">Definition</h2>
        <p className="mt-3">{doc.definition}</p>
      </section>

      <section id="live-example" className="scroll-mt-24 mt-10">
        <h2 className="text-[22px] font-semibold tracking-tight text-foreground">Live example</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A complete table using <InlineTag slug={doc.slug} />. Select related elements in the anatomy diagram to see how they fit together.
        </p>
        <div className="mt-4">
          <TableAnatomy
            initial={current ?? "table"}
            compact
            currentSlug={doc.slug}
            summaries={Object.fromEntries(publishedSlugs.map((slug) => [slug, TAG_SUMMARIES[slug as TagSlug]]))}
          />
        </div>
        <InteractiveCodeExample
          exampleId={doc.exampleId}
          title={`${formatTagName(doc.slug)} example`}
          generatorCompatible={doc.generatorCompatible}
        />
      </section>

      <section id="syntax" className="scroll-mt-24 mt-10">
        <h2 className="text-[22px] font-semibold tracking-tight text-foreground">Syntax</h2>
        <HighlightedCode code={doc.syntax} language="html" filename="syntax.html" />
      </section>

      <section id="usage" className="scroll-mt-24 mt-10">
        <h2 className="text-[22px] font-semibold tracking-tight text-foreground">Usage</h2>
        <p className="mt-3">{doc.usage}</p>
      </section>

      <section id="permitted-elements" className="scroll-mt-24 mt-10">
        <h2 className="text-[22px] font-semibold tracking-tight text-foreground">Permitted elements</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-white p-4">
            <h3 className="text-sm font-semibold text-foreground">Parents</h3>
            <p className="mt-2 text-sm">
              {doc.permittedParents.length > 0 ? (
                <TagList slugs={doc.permittedParents} hrefFor={hrefFor} />
              ) : (
                <>
                  <InlineTag slug="table" href={hrefFor("table")} /> is used as flow content in the document.
                </>
              )}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-white p-4">
            <h3 className="text-sm font-semibold text-foreground">Children</h3>
            <ul className="mt-2 space-y-1.5 text-sm">
              {doc.permittedChildren.length > 0 ? (
                doc.permittedChildren.map((slug) => (
                  <li key={slug}>
                    <InlineTag slug={slug} href={hrefFor(slug)} />
                    {" — "}
                    {TAG_DISPLAY_NAMES[slug as TagSlug] ?? slug}
                  </li>
                ))
              ) : (
                <li>This element does not contain other table elements.</li>
              )}
            </ul>
          </div>
        </div>
      </section>

      {doc.attributes.length > 0 ? (
        <section id="attributes" className="scroll-mt-24 mt-10">
          <h2 className="text-[22px] font-semibold tracking-tight text-foreground">Attributes</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="py-2 pr-4 font-semibold text-foreground">
                    Attribute
                  </th>
                  <th scope="col" className="py-2 font-semibold text-foreground">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody>
                {doc.attributes.map((attribute) => (
                  <tr key={attribute.name} className="border-b border-border">
                    <th scope="row" className="py-2.5 pr-4 font-mono font-medium text-foreground">
                      {attribute.name}
                      {attribute.obsolete ? (
                        <span className="ml-2 font-sans text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                          Obsolete
                        </span>
                      ) : null}
                    </th>
                    <td className="py-2.5 text-muted-foreground">{attribute.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {doc.cssNotes ? (
        <section id="styling-with-css" className="scroll-mt-24 mt-10">
          <h2 className="text-[22px] font-semibold tracking-tight text-foreground">Styling with CSS</h2>
          <p className="mt-3">{doc.cssNotes}</p>
          <p className="mt-3">
            See the{" "}
            <Link href="/properties" className="font-medium text-brand-dark hover:underline">
              CSS properties reference
            </Link>{" "}
            for table-specific examples.
          </p>
        </section>
      ) : null}

      {doc.accessibility ? (
        <section id="accessibility" className="scroll-mt-24 mt-10">
          <h2 className="text-[22px] font-semibold tracking-tight text-foreground">Accessibility</h2>
          <DocCallout tone="accessibility">{doc.accessibility}</DocCallout>
        </section>
      ) : null}

      {doc.mistakes.length > 0 ? (
        <section id="common-mistakes" className="scroll-mt-24 mt-10">
          <h2 className="text-[22px] font-semibold tracking-tight text-foreground">Common mistakes</h2>
          <div className="mt-2">
            {doc.mistakes.map((mistake) => (
              <CommonMistakeBlock key={mistake.title} mistake={mistake} />
            ))}
          </div>
        </section>
      ) : null}

      {doc.relatedSlugs.length > 0 ? (
        <section id="related-elements" className="scroll-mt-24 mt-10">
          <h2 className="text-[22px] font-semibold tracking-tight text-foreground">Related elements</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {doc.relatedSlugs
              .filter((slug) => publishedSlugs.includes(slug))
              .slice(0, 4)
              .map((slug) => (
                <CompactReferenceCard
                  key={slug}
                  slug={slug}
                  displayName={TAG_DISPLAY_NAMES[slug as TagSlug] ?? slug}
                  summary={TAG_SUMMARIES[slug as TagSlug] ?? ""}
                />
              ))}
          </div>
        </section>
      ) : null}

      {articles.length > 0 ? (
        <section id="related-guides" className="scroll-mt-24 mt-10">
          <h2 className="text-[22px] font-semibold tracking-tight text-foreground">Related guides</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {articles.slice(0, 3).map((article) => (
              <article key={article.slug} className="overflow-hidden rounded-lg border border-border bg-white">
                <ArticleThumb variant={articleThumbVariant(article.slug)} />
                <div className="p-4">
                  <h3 className="text-[16px] font-semibold">
                    <Link href={`/blog/${article.slug}`} className="hover:underline">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-[13px] leading-5 text-muted-foreground">{article.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <PrevNextNav previous={previous} next={next} />
    </article>
  );
}
