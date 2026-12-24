import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy Policy — HTML Tables",
  description: "How HTML Tables handles information. Table data stays in your browser.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-semibold">Privacy Policy</h1>
      <div className="mt-4 space-y-4 text-sm leading-6 text-muted-foreground">
        <p>
          HTML Tables is a helper site. The generator processes CSV files, pasted spreadsheet data,
          Markdown, and JSON in your browser. Table contents, uploaded files, and clipboard data are not
          sent to HTML Tables servers for storage, analysis, or conversion.
        </p>
        <p>
          If local saving is enabled, the current table is stored in this browser so a refresh can restore
          it. You can turn local saving off in the generator toolbar. Clearing site data removes the saved
          table. Older HTML Tables generator keys in this browser are left in place after a one-time local
          migration so original data remains recoverable.
        </p>
        <p>
          This site does not currently include advertising pixels, affiliate links, a newsletter, or
          visitor accounts. Editorial pages may request published articles from Sanity, a content host.
          Those requests do not include visitor table data.
        </p>
        <p>
          On the public production site we use Google Analytics 4 to understand which pages are visited.
          Google may set cookies or similar identifiers and collect usage data such as the page URL,
          approximate location, and device information. Table contents, pasted data, and uploaded files
          are not sent to Google Analytics. Google&apos;s own practices are described in the{" "}
          <a
            className="text-foreground underline underline-offset-2"
            href="https://policies.google.com/privacy"
            rel="noreferrer"
          >
            Google Privacy Policy
          </a>
          .
        </p>
        <p>
          The site is hosted on Vercel. Hosting providers may keep standard request logs such as IP
          address, user agent, and the requested URL. This page does not claim that no logs exist.
        </p>
        <p>
          If error reporting or additional tracking is added later, this policy should be updated before
          those features ship.
        </p>
      </div>
    </main>
  );
}
