"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

export function CopyButton({
  value,
  label = "Copy",
  tone = "light",
}: {
  value: string;
  label?: string;
  tone?: "light" | "dark";
}) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const input = document.createElement("textarea");
        input.value = value;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        const ok = document.execCommand("copy");
        input.remove();
        if (!ok) throw new Error("copy failed");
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
    <Button
      size="sm"
      variant={tone === "dark" ? "ghost" : "outline"}
      data-testid="copy-source"
      className={cn(
        tone === "dark" && "h-7 border-0 bg-transparent text-[#d4d4d8] hover:bg-white/10 hover:text-white",
      )}
      onClick={copy}
      aria-live="polite"
    >
      {copied ? <Check /> : <Copy />}
      {failed ? "Copy failed" : copied ? "Copied" : label}
    </Button>
  );
}
