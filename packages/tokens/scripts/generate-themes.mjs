import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { teamsHighContrastTheme, webDarkTheme, webLightTheme } from "@fluentui/react-components";

function compareCodeUnits(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function formatThemeObject(theme) {
  const entries = Object.entries(theme).toSorted(([a], [b]) => compareCodeUnits(a, b));
  const lines = entries.map(([key, value]) => `  ${key}: ${JSON.stringify(value)},`);
  return `{\n${lines.join("\n")}\n}`;
}

const content = `// Generated from @fluentui/react-components by scripts/generate-themes.mjs.
// Do not edit manually; run \`pnpm --filter @fluent-ui-sdk/tokens generate\` to regenerate.

export const webLightTheme = ${formatThemeObject(webLightTheme)} as const;

export type FluentTheme = Record<keyof typeof webLightTheme, string | number>;

export const webDarkTheme: FluentTheme = ${formatThemeObject(webDarkTheme)};

export const teamsHighContrastTheme: FluentTheme = ${formatThemeObject(teamsHighContrastTheme)};
`;

const outPath = resolve(import.meta.dirname, "../src/generated-themes.ts");
writeFileSync(outPath, content, "utf8");
console.log(`Generated ${outPath}`);
