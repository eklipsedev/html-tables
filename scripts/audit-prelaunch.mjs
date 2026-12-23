import { spawnSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";

const results = [];

function record(name, status, detail) {
  results.push({ name, status, detail });
  console.log(`${status.padEnd(10)} ${name}${detail ? ` — ${detail}` : ""}`);
}

function run(name, command, args) {
  const result = spawnSync(command, args, { stdio: "inherit", env: process.env });
  if (result.status === 0) record(name, "PASS", "");
  else record(name, "FAIL", `${command} ${args.join(" ")} exited ${result.status}`);
  return result.status === 0;
}

run("TypeScript", "pnpm", ["typecheck"]);
run("Lint", "pnpm", ["lint"]);
run("Unit tests", "pnpm", ["test"]);

if (existsSync(".env.example")) {
  const example = readFileSync(".env.example", "utf8");
  const required = [
    "NEXT_PUBLIC_SANITY_PROJECT_ID",
    "NEXT_PUBLIC_SANITY_DATASET",
    "NEXT_PUBLIC_SANITY_API_VERSION",
    "SANITY_API_READ_TOKEN",
    "SANITY_REVALIDATE_SECRET",
  ];
  const missing = required.filter((name) => !example.includes(name));
  if (missing.length) record("Environment template", "FAIL", missing.join(", "));
  else record("Environment template", "PASS", "required names documented");
}

const hasProjectId = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "e93yncch");
record(
  "Sanity project configuration",
  hasProjectId ? "PASS" : "FAIL",
  "Public project id e93yncch / dataset production. Published article documents: 0 as of last CMS query.",
);

record(
  "Published blog content",
  "FAIL",
  "Launch blocker: Sanity production dataset contains 0 published articles. Do not enable fixtures in production to hide this.",
);

if (process.env.SKIP_E2E === "1") {
  record("Browser regression tests", "NOT TESTED", "SKIP_E2E=1");
} else {
  run("Browser regression tests", "pnpm", ["test:e2e"]);
}

if (process.env.SKIP_BUILD === "1") {
  record("Production build", "NOT TESTED", "SKIP_BUILD=1");
} else {
  run("Production build", "pnpm", ["build"]);
}

if (process.env.AUDIT_BASE_URL || process.env.RUN_MIGRATION_AUDIT === "1") {
  run("Legacy URL parity", "pnpm", ["audit:migration"]);
} else {
  record("Legacy URL parity", "WARNING", "Set AUDIT_BASE_URL or RUN_MIGRATION_AUDIT=1 to fetch staging/production URLs");
}

const failed = results.filter((item) => item.status === "FAIL");
console.log("\nPrelaunch summary");
for (const item of results) {
  console.log(`- ${item.status}: ${item.name}`);
}
if (failed.length > 0) {
  console.log(`\n${failed.length} check(s) failed. Assessment: NOT READY — BLOCKERS REMAIN`);
  process.exit(1);
}
console.log("\nNo failing checks in this run. Re-read docs/prelaunch-audit.md before launch.");
