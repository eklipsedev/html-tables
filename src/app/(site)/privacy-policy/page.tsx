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
          Markdown, and JSON in your browser. That table data is not uploaded to HTML Tables or an
          analytics service.
        </p>
        <p>
          If local saving is enabled, the current table is stored in this browser so a refresh can
          restore it. You can turn local saving off in the generator toolbar. Clearing site data
          removes the saved table.
        </p>
        <p>
          This site does not use advertising, tracking pixels, newsletters, or a contact form, and it
          does not ask you to create an account.
        </p>
        <p>
          Editorial pages may load published articles from a content service when that service is
          configured. Hosting providers may keep standard request logs such as IP address, user agent,
          and the requested URL.
        </p>
      </div>
    </main>
  );
}
