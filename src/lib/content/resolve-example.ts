import { YOUTUBE_PREVIEW_CHROME, getExampleTable, getHandAuthoredExample, isGeneratorCompatibleExample } from "./examples";
import { buildPreviewDocument } from "./preview-document";
import { highlightCode } from "../highlight";
import { generateCss, generateHtml, generateOutput } from "@/lib/table-engine";

export type ResolvedExample = {
  title?: string;
  description?: string;
  html?: string;
  css?: string;
  combined?: string;
  highlightedHtml?: string;
  highlightedCss?: string;
  highlightedCombined?: string;
  previewDocument?: string;
  exampleId?: string;
  generatorCompatible: boolean;
  responsive: boolean;
  caption?: string;
  defaultTab?: "preview" | "html" | "css" | "combined";
  allowFullscreen: boolean;
};

export async function resolveInteractiveExample(input: {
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
}): Promise<ResolvedExample | null> {
  let sourceHtml = input.html;
  let sourceCss = input.css;
  let sourcePreview = input.previewHtml;
  let combined: string | undefined;
  let compatible = input.generatorCompatible ?? false;
  let resolvedResponsive = input.responsive ?? false;
  let resolvedCaption = input.caption;
  const resolvedId = input.exampleId;

  if (input.exampleId) {
    const table = getExampleTable(input.exampleId);
    if (table) {
      sourceHtml = generateHtml(table);
      sourceCss = generateCss(table);
      combined = generateOutput(table).combined;
      compatible = true;
    } else {
      const authored = getHandAuthoredExample(input.exampleId);
      if (authored) {
        sourceHtml = authored.html;
        sourceCss = authored.css;
        sourcePreview = authored.previewHtml ?? sourcePreview;
        compatible = false;
        resolvedResponsive = authored.responsive ?? resolvedResponsive;
        resolvedCaption = authored.caption ?? resolvedCaption;
      }
    }
    if (input.generatorCompatible === false) compatible = false;
    compatible = compatible && isGeneratorCompatibleExample(input.exampleId);
  }

  if (!sourceHtml) return null;

  const [highlightedHtml, highlightedCss, highlightedCombined] = await Promise.all([
    highlightCode(sourceHtml, "html"),
    sourceCss ? highlightCode(sourceCss, "css") : Promise.resolve(""),
    combined ? highlightCode(combined, "html") : Promise.resolve(""),
  ]);

  return {
    title: input.title,
    description: input.description,
    html: sourceHtml,
    css: sourceCss,
    combined,
    highlightedHtml,
    highlightedCss: highlightedCss || undefined,
    highlightedCombined: highlightedCombined || undefined,
    previewDocument: buildPreviewDocument({
      html: sourcePreview || sourceHtml,
      css: sourceCss,
      previewCss: sourcePreview ? YOUTUBE_PREVIEW_CHROME : undefined,
    }),
    exampleId: resolvedId,
    generatorCompatible: compatible,
    responsive: resolvedResponsive,
    caption: resolvedCaption,
    defaultTab: input.defaultTab,
    allowFullscreen: input.allowFullscreen !== false,
  };
}
