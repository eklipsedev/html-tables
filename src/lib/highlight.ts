import { codeToHtml, type ShikiTransformer } from "shiki";
import { parseLineHighlights, shouldShowLineNumbers } from "./line-highlights";

export type HighlightOptions = {
  highlightLines?: string | number[];
  showLineNumbers?: boolean;
};

function lineTransformer(highlightLines: number[]): ShikiTransformer {
  const highlighted = new Set(highlightLines);
  return {
    name: "html-tables-lines",
    line(node, line) {
      node.properties = node.properties ?? {};
      node.properties["data-line"] = String(line);
      if (highlighted.has(line)) this.addClassToHast(node, "line-highlighted");
    },
  };
}

export async function highlightCode(code: string, language: string, options: HighlightOptions = {}): Promise<string> {
  const highlightLines = parseLineHighlights(options.highlightLines);
  const transformers = [lineTransformer(highlightLines)];
  try {
    return await codeToHtml(code, {
      lang: language,
      theme: "github-dark",
      transformers,
    });
  } catch {
    return codeToHtml(code, {
      lang: "text",
      theme: "github-dark",
      transformers,
    });
  }
}

export function codeBlockOptions(code: string, options: HighlightOptions = {}) {
  return {
    highlightLines: parseLineHighlights(options.highlightLines),
    showLineNumbers: shouldShowLineNumbers(code, options.showLineNumbers),
  };
}
