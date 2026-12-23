"use client";

import { useState, type ReactNode } from "react";
import { Check, Link2 } from "lucide-react";
import { usePathname } from "next/navigation";
import { SITE_ORIGIN } from "@/lib/site";
import { cn } from "cn";

export function ArticleHeading({
  as: Tag,
  id,
  children,
}: {
  as: "h2" | "h3";
  id?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copyLink() {
    if (!id) return;
    const url = `${SITE_ORIGIN}${pathname}#${id}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        throw new Error("clipboard unavailable");
      }
      setFailed(false);
      setCopied(true);
    } catch {
      setFailed(true);
      setCopied(false);
    }
    window.setTimeout(() => {
      setCopied(false);
      setFailed(false);
    }, 2000);
  }

  return (
    <Tag id={id} className={cn("article-heading group/heading scroll-mt-[calc(var(--header-height)+var(--reading-progress-height)+16px)]")}>
      <span className="article-heading__text">{children}</span>
      {id ? (
        <button
          type="button"
          className="heading-anchor"
          onClick={copyLink}
          aria-label={copied ? "Section link copied" : failed ? "Could not copy section link" : "Copy link to this section"}
        >
          {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Link2 className="size-3.5" aria-hidden="true" />}
        </button>
      ) : null}
    </Tag>
  );
}
