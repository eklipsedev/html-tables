import { GoogleAnalytics } from "@next/third-parties/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { getArticles } from "@/lib/content/provider";
import { organizationJsonLd } from "@/lib/json-ld";
import { buildSearchIndex } from "@/lib/search";
import { GA_MEASUREMENT_ID, shouldLoadGoogleAnalytics } from "@/lib/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const articles = await getArticles();

  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow"
      >
        Skip to content
      </a>
      <SiteHeader searchItems={buildSearchIndex(articles)} />
      <div id="main-content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        {children}
      </div>
      <SiteFooter />
      {shouldLoadGoogleAnalytics() ? <GoogleAnalytics gaId={GA_MEASUREMENT_ID} /> : null}
    </>
  );
}
