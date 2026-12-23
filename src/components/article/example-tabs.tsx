"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ExampleTabs({
  html,
  css,
  combined,
}: {
  html: string;
  css: string;
  combined: string;
}) {
  const previewDocument = `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:12px;font-family:system-ui,sans-serif}${css}</style></head><body>${html}</body></html>`;

  return (
    <Tabs defaultValue="preview">
      <TabsList className="mx-3 mt-2">
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="html">HTML</TabsTrigger>
        <TabsTrigger value="css">CSS</TabsTrigger>
        <TabsTrigger value="combined">Combined</TabsTrigger>
      </TabsList>
      <TabsContent value="preview" className="p-3">
        <iframe
          title="Table example preview"
          sandbox=""
          srcDoc={previewDocument}
          className="h-60 w-full rounded-md border border-border bg-white"
        />
      </TabsContent>
      <TabsContent value="html" className="p-3">
        <pre className="overflow-auto rounded-md bg-code p-3 font-mono text-xs text-zinc-100">
          <code>{html}</code>
        </pre>
      </TabsContent>
      <TabsContent value="css" className="p-3">
        <pre className="overflow-auto rounded-md bg-code p-3 font-mono text-xs text-zinc-100">
          <code>{css}</code>
        </pre>
      </TabsContent>
      <TabsContent value="combined" className="p-3">
        <pre className="overflow-auto rounded-md bg-code p-3 font-mono text-xs text-zinc-100">
          <code>{combined}</code>
        </pre>
      </TabsContent>
    </Tabs>
  );
}
