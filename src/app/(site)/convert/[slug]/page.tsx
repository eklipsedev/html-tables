import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GeneratorApp } from "@/components/generator/generator-app";
import { converters, getConverter } from "@/lib/content/reference";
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

  return (
    <main className="site-wrap flex w-full flex-1 flex-col gap-8 py-6">
      <section className="max-w-3xl space-y-2">
        <p className="eyebrow">Convert</p>
        <h1 className="text-[32px] font-semibold tracking-[-0.03em]" data-testid="converter-title">
          {doc.title}
        </h1>
        <p className="text-base text-muted-foreground">{doc.intro}</p>
      </section>
      <Suspense fallback={<div className="rounded-md border border-border bg-card p-6 text-sm">Loading converter…</div>}>
        <GeneratorApp />
      </Suspense>
      <section className="max-w-3xl">
        <h2 className="text-lg font-semibold">How to convert</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          {doc.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          {doc.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
