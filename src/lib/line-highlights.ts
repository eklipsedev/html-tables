export function parseLineHighlights(input?: string | number[] | null): number[] {
  if (!input) return [];
  if (Array.isArray(input)) {
    return [...new Set(input.filter((line) => Number.isInteger(line) && line > 0))].sort((a, b) => a - b);
  }

  const lines = new Set<number>();
  for (const part of input.split(",")) {
    const token = part.trim();
    if (!token) continue;
    const range = token.split("-");
    const start = Number(range[0]);
    const end = range.length > 1 ? Number(range[1]) : start;
    if (!Number.isInteger(start) || start < 1) continue;
    const last = Number.isInteger(end) && end >= start ? end : start;
    for (let line = start; line <= last; line += 1) lines.add(line);
  }
  return [...lines].sort((a, b) => a - b);
}

export function shouldShowLineNumbers(code: string, preference?: boolean | null): boolean {
  if (preference === true) return true;
  if (preference === false) return false;
  const lines = code.replace(/\n$/, "").split("\n").length;
  return lines >= 5;
}
