const TOKEN_LIMIT = 24_000;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function wrap(cls: string, value: string): string {
  return `<span class="${cls}">${value}</span>`;
}

function highlightHtml(escaped: string): string {
  return escaped.replace(
    /(&lt;\/?)([a-zA-Z][\w:-]*)((?:\s+[\w:-]+(?:\s*=\s*(?:&quot;.*?&quot;|&#39;.*?&#39;|[^\s&]*))?)*)(\s*\/?&gt;)/g,
    (_match, open: string, tag: string, attrs: string, close: string) => {
      const coloredAttrs = attrs.replace(
        /([\w:-]+)(\s*=\s*)(&quot;.*?&quot;|&#39;.*?&#39;|[^\s&]*)/g,
        (_attr, name: string, eq: string, value: string) =>
          `${wrap("syntax-attr", name)}${eq}${wrap("syntax-value", value)}`,
      );
      return `${wrap("syntax-punct", open)}${wrap("syntax-tag", tag)}${coloredAttrs}${wrap("syntax-punct", close)}`;
    },
  );
}

function highlightCss(escaped: string): string {
  const withComments = escaped.replace(/\/\*[\s\S]*?\*\//g, (comment) => wrap("syntax-comment", comment));
  return withComments.replace(/([^{}/]+)\{([^}]*)\}/g, (_match, selector: string, body: string) => {
    const props = body.replace(
      /([\w-]+)(\s*:\s*)([^;]+)(;?)/g,
      (_decl, prop: string, colon: string, value: string, semi: string) =>
        `${wrap("syntax-prop", prop)}${colon}${wrap("syntax-css-value", value)}${semi}`,
    );
    return `${wrap("syntax-selector", selector)}{${props}}`;
  });
}

function highlightJson(escaped: string): string {
  return escaped
    .replace(/(&quot;.*?&quot;)(\s*:)/g, `${wrap("syntax-key", "$1")}$2`)
    .replace(/:\s*(&quot;.*?&quot;)/g, `: ${wrap("syntax-value", "$1")}`);
}

function highlightJsx(escaped: string): string {
  return highlightHtml(escaped)
    .replace(/\b(className|style|key|href)\b/g, wrap("syntax-attr", "$1"))
    .replace(/\b(return|export|function|const|from|import)\b/g, wrap("syntax-prop", "$1"));
}

export function highlightLite(code: string, language: string): string | null {
  if (code.length > TOKEN_LIMIT) return null;
  const escaped = escapeHtml(code);
  switch (language) {
    case "html":
    case "combined":
    case "xml":
      return highlightHtml(escaped);
    case "css":
      return highlightCss(escaped);
    case "json":
      return highlightJson(escaped);
    case "jsx":
    case "tsx":
      return highlightJsx(escaped);
    case "markdown":
    case "md":
      return escaped.replace(/(\|)/g, wrap("syntax-punct", "$1")).replace(/^(#+\s.*)$/gm, wrap("syntax-tag", "$1"));
    default:
      return escaped;
  }
}

export function escapeCode(code: string): string {
  return escapeHtml(code);
}
