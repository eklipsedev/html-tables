import { InteractiveCodeExample } from "@/components/docs/interactive-code-example";

export async function InteractiveExample({ exampleId, title }: { exampleId: string; title: string }) {
  return <InteractiveCodeExample exampleId={exampleId} title={title} />;
}
