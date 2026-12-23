import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact — HTML Tables",
  description: "How to get in touch with HTML Tables about bugs, features, and general questions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <p className="eyebrow">Support</p>
      <h1 className="mt-2 text-2xl font-semibold">Get in touch</h1>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        HTML Tables is a small helper site for building and learning about HTML tables. There is currently no
        public contact inbox, contact form, or newsletter signup configured for this website.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { title: "Report a bug", text: "Describe unexpected generator or documentation behavior in a future support destination once one is published." },
          { title: "Suggest a feature", text: "Feature requests are not collected on this page until a public contact method is configured." },
          { title: "General inquiries", text: "There is no email address published in site settings, so this page does not invent one." },
        ].map((item) => (
          <section key={item.title} className="rounded-lg border border-border bg-white p-4">
            <h2 className="text-sm font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
