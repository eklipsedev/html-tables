export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function uniqueHeadingId(text: string, used: Set<string>, preferred?: string): string {
  const slugPreferred = preferred && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(preferred) ? preferred : "";
  const base = slugPreferred || slugifyHeading(text) || "section";
  let id = base;
  let n = 2;
  while (used.has(id)) {
    id = `${base}-${n}`;
    n += 1;
  }
  used.add(id);
  return id;
}
