import { defineCliConfig } from "sanity/cli";
import { sanityEnv } from "./src/sanity/env";

export default defineCliConfig({
  api: {
    projectId: sanityEnv.projectId || "placeholder",
    dataset: sanityEnv.dataset,
  },
});
