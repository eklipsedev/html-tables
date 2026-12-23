import { highlightCode } from "@/lib/highlight";
import { CopyButton } from "@/components/article/copy-button";
import type { CommonMistake } from "@/lib/content/types";
import { CircleAlert, CircleCheck } from "lucide-react";

export async function CommonMistakeBlock({ mistake }: { mistake: CommonMistake }) {
  const incorrect = mistake.incorrectExample ? await highlightCode(mistake.incorrectExample, "html") : null;
  const corrected = mistake.correctedExample ? await highlightCode(mistake.correctedExample, "html") : null;

  return (
    <article className="border-b border-border py-6 last:border-b-0">
      <h3 className="text-base font-semibold">{mistake.title}</h3>
      <p className="mt-2 text-[15px] leading-7 text-secondary-foreground">{mistake.explanation}</p>
      {incorrect ? (
        <figure className="mt-4 overflow-hidden rounded-lg border border-border">
          <div className="flex items-center justify-between bg-[#f7f8fa] px-3 py-2 text-[12px]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CircleAlert className="size-3.5 text-brand-dark" aria-hidden="true" />
              Incorrect example
            </span>
            {mistake.incorrectExample ? <CopyButton value={mistake.incorrectExample} /> : null}
          </div>
          <div className="docs-code overflow-auto" dangerouslySetInnerHTML={{ __html: incorrect }} />
        </figure>
      ) : null}
      {corrected ? (
        <figure className="mt-3 overflow-hidden rounded-lg border border-border">
          <div className="flex items-center justify-between bg-[#f7f8fa] px-3 py-2 text-[12px]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CircleCheck className="size-3.5 text-foreground" aria-hidden="true" />
              Corrected example
            </span>
            {mistake.correctedExample ? <CopyButton value={mistake.correctedExample} /> : null}
          </div>
          <div className="docs-code overflow-auto" dangerouslySetInnerHTML={{ __html: corrected }} />
        </figure>
      ) : null}
    </article>
  );
}
