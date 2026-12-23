export type ExampleLoadIntent = "skip" | "load" | "prompt";

export function decideExampleLoad({
  exampleId,
  exampleSerialized,
  currentSerialized,
  untouchedSerialized,
  appliedExampleId,
}: {
  exampleId: string;
  exampleSerialized: string;
  currentSerialized: string;
  untouchedSerialized: string[];
  appliedExampleId: string | null;
}): ExampleLoadIntent {
  if (appliedExampleId === exampleId) return "skip";
  if (currentSerialized === exampleSerialized) return "skip";
  if (untouchedSerialized.includes(currentSerialized)) return "load";
  return "prompt";
}

export const APPLIED_EXAMPLE_SESSION_KEY = "htmltables.applied-example.v1";
export const TABLE_BACKUP_KEY = "htmltables.generator.backup.v1";
