"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { SITE_ORIGIN } from "@/lib/site";

export function ShareLinkButton({ path }: { path: string }) {
  const [copied, setCopied] = useState(false);
  const url = `${SITE_ORIGIN}${path}`;

  async function share() {
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      } catch {
        setCopied(false);
      }
    }
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-[13px] text-muted-foreground hover:bg-muted hover:text-foreground"
      aria-live="polite"
    >
      {copied ? <Check className="size-3.5" /> : <Link2 className="size-3.5" />}
      {copied ? "Copied" : "Copy link"}
    </button>
  );
}
