import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact — HTML Tables",
  description: "HTML Tables does not collect messages or run a contact form.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-semibold">Contact</h1>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        HTML Tables is a small helper site for building and learning about HTML tables. There is no
        contact form, inbox, or newsletter. Table data stays in your browser, and this site does not
        collect questions or personal details.
      </p>
    </main>
  );
}
