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
          This site does not currently include advertising pixels, affiliate links, a newsletter, visitor
          accounts, or a contact form. Editorial pages may request published articles from Sanity, a
          content host. Those requests do not include visitor table data.
        </p>
        <p>
          The site is hosted on Vercel. Hosting providers may keep standard request logs such as IP
          address, user agent, and the requested URL. This page does not claim that no logs exist.
        </p>
        <p>
          If analytics, error reporting, or a public contact email is added later, this policy should be
          updated before those features ship.
        </p>
      </div>
    </main>
  );
}
