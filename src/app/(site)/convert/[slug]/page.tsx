import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GeneratorApp } from "@/components/generator/generator-app";
import { JsonLd } from "@/components/seo/json-ld";
import { converters, getConverter } from "@/lib/content/reference";
import { converterJsonLd } from "@/lib/json-ld";
import { DEFAULT_IMPORT_LIMITS } from "@/lib/table-engine";
import { createMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return converters.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getConverter(slug);
  if (!doc) return {};
  return createMetadata({
    title: `${doc.title} — HTML Tables`,
    description: doc.description,
    path: `/convert/${doc.slug}`,
  });
}

export default async function ConvertPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getConverter(slug);
  if (!doc) notFound();
  const related = doc.relatedSlugs
    .map((relatedSlug) => getConverter(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <main className="site-wrap flex w-full flex-1 flex-col gap-5 py-4 md:gap-8 md:py-6">
      <JsonLd data={converterJsonLd(doc)} />
      <section className="max-w-3xl space-y-1.5 md:space-y-2">
        <p className="eyebrow">Convert</p>
        <h1 className="text-[28px] font-semibold tracking-[-0.03em] sm:text-[32px]" data-testid="converter-title">
          {doc.title}
        </h1>
        <p className="text-base text-muted-foreground">{doc.intro}</p>
        <p className="text-sm text-muted-foreground">
          Import limit: {Math.round(DEFAULT_IMPORT_LIMITS.maxFileBytes / 1_000_000)} MB, {DEFAULT_IMPORT_LIMITS.maxRows}{" "}
          rows, and {DEFAULT_IMPORT_LIMITS.maxColumns} columns. Processing stays in this browser.
        </p>
      </section>
      <Suspense fallback={<div className="rounded-md border border-border bg-card p-6 text-sm">Loading converter…</div>}>
        <GeneratorApp />
      </Suspense>
      <section className="max-w-3xl space-y-8">
        <div>
          <h2 className="text-lg font-semibold">How to convert</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
            {doc.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Example input</h2>
          <pre className="mt-3 overflow-x-auto rounded-md border border-border bg-muted/40 p-4 text-[13px] leading-6">
            <code>{doc.exampleInput}</code>
          </pre>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Corresponding HTML</h2>
          <pre className="mt-3 overflow-x-auto rounded-md border border-border bg-muted/40 p-4 text-[13px] leading-6">
            <code>{doc.exampleHtml}</code>
          </pre>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Limits</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            {doc.limitations.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Troubleshooting</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            {doc.troubleshooting.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
        {related.length > 0 ? (
          <div>
            <h2 className="text-lg font-semibold">Related converters</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/convert/${item.slug}`} className="font-medium text-brand-dark hover:underline">
                    {item.title}
                  </Link>
                  <span className="text-muted-foreground"> — {item.description}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>
    </main>
  );
}
