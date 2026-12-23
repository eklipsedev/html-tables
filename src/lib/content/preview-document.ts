function escapeStyle(css: string): string {
  return css.replace(/<\/style/gi, "<\\/style");
}

export function buildPreviewDocument({
  html,
  css,
  previewCss,
}: {
  html: string;
  css?: string;
  previewCss?: string;
}): string {
  const chrome = previewCss ?? `body{margin:16px;font-family:ui-sans-serif,system-ui,sans-serif;color:#171719}table{border-collapse:collapse;width:100%}th,td{border:1px solid #e2e4e9;padding:8px 12px;text-align:left}th{background:#202124;color:#fff}caption{caption-side:top;text-align:left;font-weight:600;margin-bottom:8px}`;
  const authored = css ? escapeStyle(css) : "";
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${chrome}${authored ? `\n${authored}` : ""}</style></head><body>${html}</body></html>`;
}
