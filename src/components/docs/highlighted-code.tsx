import { CodeBlock } from "@/components/article/code-block";

export async function HighlightedCode({
  code,
  language,
  filename,
}: {
  code: string;
  language: string;
  filename?: string;
}) {
  return <CodeBlock code={code} language={language} filename={filename} />;
}
