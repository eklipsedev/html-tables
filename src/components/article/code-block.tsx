import { Code2 } from "lucide-react";
import { highlightCode } from "@/lib/highlight";
import { shouldShowLineNumbers } from "@/lib/line-highlights";
import { cn } from "cn";
import { CopyButton } from "./copy-button";

const LANGUAGE_LABELS: Record<string, string> = {
  html: "HTML",
  css: "CSS",
  javascript: "JS",
  js: "JS",
  json: "JSON",
  tsx: "TSX",
  typescript: "TS",
};

export function CodeBlockView({
  code,
  html,
  language,
  filename,
  caption,
  numbered,
  className,
}: {
  code: string;
  html?: string;
  language: string;
  filename?: string;
  caption?: string;
  numbered?: boolean;
  className?: string;
}) {
  const languageLabel = LANGUAGE_LABELS[language.toLowerCase()] ?? language.toUpperCase();

  return (
    <figure className={cn("code-block", numbered && "code-block--numbered", className)} data-testid="code-block">
      <div className="code-block__toolbar">
        <div className="flex min-w-0 items-center gap-2 text-[12px]">
          <Code2 className="size-3.5 shrink-0 text-[#a1a1aa]" aria-hidden="true" />
          <span className="font-mono tracking-[0.08em] text-[#e4e4e7] uppercase">{languageLabel}</span>
          {filename ? (
            <>
              <span className="h-3 w-px bg-[#343438]" aria-hidden="true" />
              <span className="truncate font-mono text-[#a1a1aa]">{filename}</span>
            </>
          ) : null}
        </div>
        <CopyButton value={code} tone="dark" />
      </div>
      {html ? (
        <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <pre className="overflow-x-auto p-5 font-mono text-[14px] leading-[1.7] text-zinc-100">
          <code>{code}</code>
        </pre>
      )}
      {caption ? (
        <figcaption className="border-t border-[#343438] bg-[#18181b] px-4 py-2 text-[13px] text-zinc-400">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

export async function CodeBlock({
  code,
  language,
  filename,
  caption,
  highlightLines,
  showLineNumbers,
  className,
}: {
  code: string;
  language: string;
  filename?: string;
  caption?: string;
  highlightLines?: string | number[];
  showLineNumbers?: boolean;
  className?: string;
}) {
  const numbered = shouldShowLineNumbers(code, showLineNumbers);
  const html = await highlightCode(code, language, { highlightLines, showLineNumbers: numbered });
  return (
    <CodeBlockView
      code={code}
      html={html}
      language={language}
      filename={filename}
      caption={caption}
      numbered={numbered}
      className={className}
    />
  );
}
