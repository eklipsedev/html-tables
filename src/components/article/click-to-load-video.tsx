"use client";

import { useState } from "react";

function youtubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) return parsed.pathname.slice(1) || null;
    if (parsed.searchParams.get("v")) return parsed.searchParams.get("v");
    const parts = parsed.pathname.split("/").filter(Boolean);
    const embed = parts.indexOf("embed");
    if (embed >= 0) return parts[embed + 1] ?? null;
    return null;
  } catch {
    return null;
  }
}

export function ClickToLoadVideo({
  url,
  title,
  caption,
}: {
  url: string;
  title: string;
  caption?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const id = youtubeId(url);

  return (
    <figure className="my-7">
      <div className="overflow-hidden rounded-lg border border-border bg-[#18181b]">
        {loaded && id ? (
          <iframe
            title={title}
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
            className="aspect-video w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="flex aspect-video w-full flex-col items-center justify-center gap-2 text-white"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-white/15 text-lg" aria-hidden="true">
              ▶
            </span>
            <span className="text-sm font-medium">Load video</span>
            <span className="px-6 text-center text-[12px] text-zinc-400">{title}</span>
          </button>
        )}
      </div>
      {caption ? <figcaption className="mt-2 text-[14px] text-muted-foreground">{caption}</figcaption> : null}
    </figure>
  );
}
