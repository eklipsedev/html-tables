const CLASS_NAME_PATTERN = /^-?[_a-zA-Z]+[_a-zA-Z0-9-]*$/;
const HEX_COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

export function isValidClassName(value: string): boolean {
  return CLASS_NAME_PATTERN.test(value) && value.length <= 64;
}

export function sanitizeClassName(value: string, fallback = "table_component"): string {
  const trimmed = value.trim().replace(/\s+/g, "_");
  return isValidClassName(trimmed) ? trimmed : fallback;
}

export function isValidHexColor(value: string): boolean {
  return HEX_COLOR_PATTERN.test(value.trim());
}

export function sanitizeHexColor(value: string, fallback: string): string {
  const trimmed = value.trim();
  if (isValidHexColor(trimmed)) {
    return trimmed.length === 4
      ? `#${trimmed[1]}${trimmed[1]}${trimmed[2]}${trimmed[2]}${trimmed[3]}${trimmed[3]}`.toLowerCase()
      : trimmed.toLowerCase();
  }
  return fallback;
}

export function isSafeHref(href: string): boolean {
  const value = href.trim();
  if (!value) return false;
  if (value.startsWith("/") || value.startsWith("#") || value.startsWith("./") || value.startsWith("../")) {
    return !value.toLowerCase().startsWith("//");
  }

  try {
    const url = new URL(value);
    return SAFE_PROTOCOLS.has(url.protocol);
  } catch {
    return false;
  }
}

export function sanitizeHref(href: string | null | undefined): string | null {
  if (!href) return null;
  return isSafeHref(href) ? href.trim() : null;
}

export function isSafeCssFontFamily(value: string): boolean {
  return /^[a-zA-Z0-9 ,'"_-]+$/.test(value) && value.length <= 120;
}

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}
