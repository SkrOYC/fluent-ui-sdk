import { execFileSync, execSync } from "node:child_process";
import {
  appendFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "../../..");
const [command, arg] = process.argv.slice(2);

const TEST_EXT = {
  react: "index.test.tsx",
  solid: "index.test.tsx",
  svelte: "index.test.ts",
  vue: "index.test.ts",
  web: "index.test.ts",
  angular: "index.test.ts",
};

function run(cmd) {
  console.log(`\n$ ${cmd}`);
  const start = Date.now();
  execSync(cmd, { cwd: ROOT, stdio: "inherit" });
  return Date.now() - start;
}

function getGitSha() {
  try {
    return execSync("git rev-parse --short HEAD", { cwd: ROOT, encoding: "utf8" }).trim();
  } catch {
    return "unknown";
  }
}

function runScopedVitest(pkgName, relTestFile) {
  const start = Date.now();
  const tmpFile = join(
    tmpdir(),
    `fluent-prove-${pkgName.replace(/[^a-z0-9]/gi, "_")}-${Date.now()}.json`,
  );
  try {
    execFileSync(
      "pnpm",
      [
        "--filter",
        pkgName,
        "exec",
        "vitest",
        "run",
        "--reporter=json",
        `--outputFile=${tmpFile}`,
        relTestFile,
      ],
      { cwd: ROOT, stdio: "inherit" },
    );
    const durationMs = Date.now() - start;
    const parsed = JSON.parse(readFileSync(tmpFile, "utf8"));
    return {
      passed: parsed.numPassedTests ?? 0,
      failed: parsed.numFailedTests ?? 0,
      total: parsed.numTotalTests ?? 0,
      success: Boolean(parsed.success),
      durationMs,
    };
  } finally {
    rmSync(tmpFile, { force: true });
  }
}

function writeSummaryReport() {
  const manifest = JSON.parse(
    readFileSync(join(ROOT, "packages/parity-spec/manifest.json"), "utf8"),
  );
  const implemented = manifest.components.filter((c) => c.status === "implemented");
  const outDir = join(ROOT, "proof-artifacts");
  mkdirSync(outDir, { recursive: true });

  const rows = implemented.map((comp) => {
    const fwCoverage = manifest.frameworks.map((fw) =>
      existsSync(join(ROOT, "packages", fw, "src", comp.id, TEST_EXT[fw])) ? "OK" : "MISSING",
    );
    const primTest = existsSync(join(ROOT, "packages/primitives/src", comp.id, "index.test.ts"))
      ? "yes"
      : "wrapped";
    return {
      id: comp.id,
      upstreamName: comp.upstreamName,
      tier: comp.tier,
      strategy: comp.strategy,
      agentMode: comp.agent?.mode ?? "unknown",
      ssr: Boolean(comp.ssr),
      primitiveTest: primTest,
      frameworks: Object.fromEntries(manifest.frameworks.map((fw, i) => [fw, fwCoverage[i]])),
    };
  });

  const payload = {
    schemaVersion: "1.0.0",
    manifestVersion: manifest.version,
    gitSha: getGitSha(),
    generatedAt: new Date().toISOString(),
    implementedCount: implemented.length,
    totalCount: manifest.components.length,
    frameworks: manifest.frameworks,
    components: rows,
  };
  writeFileSync(join(outDir, "summary.json"), `${JSON.stringify(payload, null, 2)}\n`, "utf8");

  const md = [
    "# Structural Trust Verification Summary",
    "",
    `- **Git commit:** \`${payload.gitSha}\``,
    `- **Manifest version:** \`${payload.manifestVersion}\``,
    `- **Implemented components:** ${payload.implementedCount}/${payload.totalCount}`,
    `- **Frameworks:** ${manifest.frameworks.join(", ")}`,
    `- **Generated at:** ${payload.generatedAt}`,
    "",
    "| Component | Tier | Strategy | Agent | SSR | Primitive Test | 6-FW Dedicated Tests |",
    "| :--- | :--- | :--- | :--- | :--- | :--- | :--- |",
    ...rows.map(
      (r) =>
        `| \`${r.id}\` (${r.upstreamName}) | ${r.tier} | ${r.strategy} | ${r.agentMode} | ${r.ssr ? "yes" : "no"} | ${r.primitiveTest} | ${Object.values(r.frameworks).every((v) => v === "OK") ? "6/6" : "INCOMPLETE"} |`,
    ),
    "",
  ].join("\n");

  const mdPath = join(outDir, "summary.md");
  writeFileSync(mdPath, md, "utf8");

  if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${md}\n`, "utf8");
  }
  console.log(`\nWrote verification summary: ${mdPath}`);
}

if (command === "verify") {
  run("pnpm run build");
  run("pnpm run typecheck");
  run("pnpm run lint");
  run("pnpm run format:check");
  run("pnpm run parity");
  run("pnpm run test");
  run("pnpm run test:pack");
  run("pnpm run test:browser");
  run("pnpm run eval:check");
  console.log("\nAll verification gates passed.");
  process.exit(0);
}

if (command === "summary") {
  writeSummaryReport();
  process.exit(0);
}

if (command === "prove") {
  if (!arg) {
    console.error("Usage: pnpm run prove <component-id>");
    process.exit(1);
  }
  const manifest = JSON.parse(
    readFileSync(join(ROOT, "packages/parity-spec/manifest.json"), "utf8"),
  );
  const comp = manifest.components.find((c) => c.id === arg);
  if (!comp) {
    console.error(`Unknown component "${arg}" in packages/parity-spec/manifest.json`);
    process.exit(1);
  }

  const gates = [
    { label: "build", cmd: "pnpm run build" },
    { label: "typecheck (tsc + svelte-check + vue-tsc + ngc)", cmd: "pnpm run typecheck" },
    { label: "lint (oxlint --type-aware + architectural boundaries)", cmd: "pnpm run lint" },
    { label: "format (oxfmt --check)", cmd: "pnpm run format:check" },
    { label: "parity (manifest + 6-framework entry points & tests)", cmd: "pnpm run parity" },
    {
      label: "styles (token refs + @layer + exports)",
      cmd: "pnpm --filter @fluent-ui-sdk/styles test",
    },
    {
      label: "browser (headless Chromium CSS, media queries, z-index & keyboard proof)",
      cmd: "pnpm run test:browser",
    },
  ];

  const gateResults = [];
  for (const gate of gates) {
    const durationMs = run(gate.cmd);
    gateResults.push({ ...gate, durationMs });
  }

  const scopedSuites = [];
  const primitiveTestRel = `src/${comp.id}/index.test.ts`;
  if (existsSync(join(ROOT, "packages/primitives", primitiveTestRel))) {
    const res = runScopedVitest("@fluent-ui-sdk/primitives", primitiveTestRel);
    if (!res.success) process.exit(1);
    scopedSuites.push({
      scope: "@fluent-ui-sdk/primitives",
      file: `packages/primitives/${primitiveTestRel}`,
      ...res,
    });
  }

  for (const fw of manifest.frameworks) {
    const rel = `src/${comp.id}/${TEST_EXT[fw]}`;
    const res = runScopedVitest(`@fluent-ui-sdk/${fw}`, rel);
    if (!res.success) process.exit(1);
    scopedSuites.push({
      scope: `@fluent-ui-sdk/${fw}`,
      file: `packages/${fw}/${rel}`,
      ...res,
    });
  }

  const outDir = join(ROOT, "proof-artifacts");
  mkdirSync(outDir, { recursive: true });
  const generatedAt = new Date().toISOString();
  const gitSha = getGitSha();

  const jsonPayload = {
    schemaVersion: "1.0.0",
    component: comp.id,
    upstreamName: comp.upstreamName,
    gitSha,
    generatedAt,
    manifestVersion: manifest.version,
    strategy: comp.strategy,
    agent: comp.agent,
    ssr: comp.ssr,
    gates: gateResults,
    scopedSuites,
  };
  writeFileSync(
    join(outDir, `${comp.id}.json`),
    `${JSON.stringify(jsonPayload, null, 2)}\n`,
    "utf8",
  );

  const outPath = join(outDir, `${comp.id}.md`);
  const report = [
    `# Proof Artifact: ${comp.upstreamName} (\`${comp.id}\`)`,
    "",
    `- **Git commit:** \`${gitSha}\``,
    `- **Manifest version:** \`${manifest.version}\``,
    `- **Upstream reference:** \`${manifest.upstreamPackage}@${manifest.upstreamVersion}\``,
    `- **Behavior layer:** \`@ui-sdk/*@${manifest.uiSdkVersion}\` (${comp.strategy})`,
    `- **Tier:** ${comp.tier}`,
    `- **Status:** ${comp.status}`,
    `- **Agent contract:** ${comp.agent?.supported ? comp.agent.mode : "unsupported"}`,
    `- **SSR contract:** ${comp.ssr ? "supported" : "unsupported"}`,
    `- **Shared CSS:** \`@fluent-ui-sdk/styles/${comp.cssFile ?? "all.css"}\``,
    `- **Generated at:** ${generatedAt}`,
    "",
    "## Verified Gates",
    "",
    "| Gate | Command | Result | Duration |",
    "| :--- | :--- | :--- | :--- |",
    ...gateResults.map(
      (g) => `| ${g.label} | \`${g.cmd}\` | PASS | ${(g.durationMs / 1000).toFixed(1)}s |`,
    ),
    "",
    "## Scoped Component Test Suites",
    "",
    "| Package | Test File | Passed | Failed | Duration |",
    "| :--- | :--- | :--- | :--- | :--- |",
    ...scopedSuites.map(
      (s) =>
        `| \`${s.scope}\` | \`${s.file}\` | ${s.passed}/${s.total} | ${s.failed} | ${(s.durationMs / 1000).toFixed(1)}s |`,
    ),
    "",
  ].join("\n");
  writeFileSync(outPath, report, "utf8");
  console.log(`\nWrote proof artifacts: ${outPath} & ${join(outDir, `${comp.id}.json`)}`);
  process.exit(0);
}

console.error("Usage: node tools/cli/src/cli.mjs <verify|summary|prove> [component-id]");
process.exit(1);
