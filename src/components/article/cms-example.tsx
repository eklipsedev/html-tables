"use client";

import { CodeExampleClient } from "@/components/docs/code-example-client";
import { getExampleTable, getHandAuthoredExample, isGeneratorCompatibleExample } from "@/lib/content/examples";
import { buildPreviewDocument } from "@/lib/content/preview-document";
import { generateCss, generateHtml, generateOutput } from "@/lib/table-engine";

export function CmsExample({ exampleId, title }: { exampleId: string; title: string }) {
  const table = getExampleTable(exampleId);
  if (table) {
    const html = generateHtml(table);
    const css = generateCss(table);
    const combined = generateOutput(table).combined;
    return (
      <CodeExampleClient
        title={title}
        html={html}
        css={css}
        combined={combined}
        previewDocument={buildPreviewDocument({ html, css })}
        exampleId={exampleId}
        generatorCompatible={isGeneratorCompatibleExample(exampleId)}
      />
    );
  }
  const authored = getHandAuthoredExample(exampleId);
  if (!authored) return null;
  return (
    <CodeExampleClient
      title={title}
      html={authored.html}
      css={authored.css}
      previewDocument={buildPreviewDocument({ html: authored.html, css: authored.css })}
      exampleId={exampleId}
      generatorCompatible={false}
    />
  );
}
