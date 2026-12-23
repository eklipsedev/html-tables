import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";
import { sanityEnv } from "./src/sanity/env";

export default defineConfig({
  name: "html-tables",
  title: "HTML Tables",
  projectId: sanityEnv.projectId || "placeholder",
  dataset: sanityEnv.dataset,
  basePath: "/studio",
  plugins: [structureTool({ structure }), visionTool()],
  schema: { types: schemaTypes },
});
