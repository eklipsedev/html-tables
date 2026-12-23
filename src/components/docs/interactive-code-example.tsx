import { CodeExampleClient } from "@/components/docs/code-example-client";
import { resolveInteractiveExample } from "@/lib/content/resolve-example";

export async function InteractiveCodeExample({
  exampleId,
  title,
  description,
  html,
  css,
  previewHtml,
  generatorCompatible,
  responsive,
  caption,
  defaultTab,
  allowFullscreen,
}: {
  exampleId?: string;
  title?: string;
  description?: string;
  html?: string;
  css?: string;
  previewHtml?: string;
  generatorCompatible?: boolean;
  responsive?: boolean;
  caption?: string;
  defaultTab?: "preview" | "html" | "css" | "combined";
  allowFullscreen?: boolean;
}) {
  const example = await resolveInteractiveExample({
    exampleId,
    title,
    description,
    html,
    css,
    previewHtml,
    generatorCompatible,
    responsive,
    caption,
    defaultTab,
    allowFullscreen,
  });
  if (!example) return null;
  return <CodeExampleClient {...example} />;
}
