import { Suspense } from "react";
import { ConversionTools } from "@/components/home/conversion-tools";
import { FaqSection } from "@/components/home/faq-section";
import { FeaturedGuides } from "@/components/home/featured-guides";
import { HeroIntro } from "@/components/home/hero-intro";
import { HomeCta } from "@/components/home/home-cta";
import { HowItWorks } from "@/components/home/how-it-works";
import { ReferenceSection } from "@/components/home/reference-section";
import { GeneratorApp } from "@/components/generator/generator-app";
import { JsonLd } from "@/components/seo/json-ld";
import { getFeaturedArticles } from "@/lib/content/provider";
import { faqs } from "@/lib/content/reference";
import { webApplicationJsonLd } from "@/lib/json-ld";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "HTML Table Generator — Build and Style Tables",
  description:
    "Create, customize, and export responsive HTML tables. Paste data from Excel or Google Sheets, import a CSV, or start from scratch.",
  path: "/",
});

export default async function HomePage() {
  const articles = await getFeaturedArticles();

  return (
    <main className="flex w-full flex-1 flex-col">
      <JsonLd
        data={webApplicationJsonLd(
          "Create, customize, and export responsive HTML tables. Paste data from Excel or Google Sheets, import a CSV, or start from scratch.",
        )}
      />
      <div className="site-wrap">
        <HeroIntro />
        <Suspense fallback={<div className="rounded-lg border border-border bg-card p-6 text-sm">Loading generator…</div>}>
          <GeneratorApp />
        </Suspense>
      </div>
      <div className="editorial-wrap" data-site-chrome>
        <ConversionTools />
      </div>
      <HowItWorks />
      <div className="editorial-wrap" data-site-chrome>
        <ReferenceSection />
        <FeaturedGuides articles={articles} />
        <FaqSection faqs={faqs} />
      </div>
      <HomeCta />
    </main>
  );
}
