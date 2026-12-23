"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { searchItems, type SearchItem } from "@/lib/search";

export function SearchDialog({ items, variant = "header" }: { items: SearchItem[]; variant?: "header" | "menu" }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const results = useMemo(() => searchItems(query, items ?? []), [items, query]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Button
        ref={triggerRef}
        type="button"
        variant="outline"
        size="sm"
        className={
          variant === "menu"
            ? "h-11 w-full justify-start gap-2 rounded-md border-border bg-white px-3 text-[13px] text-muted-foreground hover:text-foreground"
            : "size-11 gap-2 rounded-md border-border bg-white px-0 text-[13px] text-muted-foreground hover:text-foreground sm:h-9 sm:w-auto sm:px-3 lg:size-auto"
        }
        onClick={() => setOpen(true)}
        data-testid={variant === "menu" ? "search-button-menu" : "search-button"}
        aria-label="Search HTML Tables"
      >
        <Search className="size-4 sm:size-3.5" />
        <span className={variant === "menu" ? "inline" : "hidden sm:inline"}>{variant === "menu" ? "Search HTML Tables" : "Search"}</span>
        <kbd className="ml-0.5 hidden h-[18px] items-center rounded border border-border bg-muted px-1.5 font-mono text-[10px] leading-none text-muted-foreground md:inline-flex">
          ⌘K
        </kbd>
      </Button>
      <Dialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          setActive(0);
          if (!next) {
            setQuery("");
            window.setTimeout(() => triggerRef.current?.focus(), 0);
          }
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Search</DialogTitle>
            <DialogDescription>Find the generator, converters, and reference pages.</DialogDescription>
          </DialogHeader>
          <Input
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            placeholder="Search HTML Tables"
            data-testid="search-input"
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActive((index) => Math.min(index + 1, Math.max(results.length - 1, 0)));
              }
              if (event.key === "ArrowUp") {
                event.preventDefault();
                setActive((index) => Math.max(index - 1, 0));
              }
              if (event.key === "Escape") {
                setOpen(false);
              }
              if (event.key === "Enter" && results[active]) {
                event.preventDefault();
                window.location.assign(results[active]!.href);
              }
            }}
          />
          <ul className="max-h-72 space-y-1 overflow-auto" role="listbox" aria-label="Search results">
            {results.map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-2 py-2 hover:bg-muted ${index === active ? "bg-muted" : ""}`}
                  data-testid="search-result"
                  aria-selected={index === active}
                >
                  <span className="block text-sm font-medium">{item.title}</span>
                  <span className="block text-xs text-muted-foreground">
                    {item.group} · {item.description}
                  </span>
                </Link>
              </li>
            ))}
            {results.length === 0 ? (
              <li className="px-2 py-3 text-sm text-muted-foreground">No matching pages.</li>
            ) : null}
          </ul>
        </DialogContent>
      </Dialog>
    </>
  );
}
