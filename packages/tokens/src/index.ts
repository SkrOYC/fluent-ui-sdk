import {
  teamsHighContrastTheme,
  webDarkTheme,
  webLightTheme,
  type FluentTheme,
} from "./generated-themes.js";

export type { FluentTheme };
export type Theme = FluentTheme;
export type FluentThemeName = "light" | "dark" | "high-contrast";

export const fluentThemes: Record<FluentThemeName, FluentTheme> = {
  light: webLightTheme,
  dark: webDarkTheme,
  "high-contrast": teamsHighContrastTheme,
};

function compareCodeUnits(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function themeToCssVars(theme: FluentTheme): string[] {
  return Object.entries(theme)
    .toSorted(([a], [b]) => compareCodeUnits(a, b))
    .map(([key, value]) => `  --${key}: ${value};`);
}

export function buildUiSdkBridge(theme: FluentTheme): string[] {
  return [
    `  --ui-background: ${theme.colorNeutralBackground1};`,
    `  --ui-foreground: ${theme.colorNeutralForeground1};`,
    `  --ui-muted: ${theme.colorNeutralBackground2};`,
    `  --ui-muted-foreground: ${theme.colorNeutralForeground2};`,
    `  --ui-border: ${theme.colorNeutralStroke1};`,
    `  --ui-input: ${theme.colorNeutralStroke1};`,
    `  --ui-primary: ${theme.colorBrandBackground};`,
    `  --ui-primary-foreground: ${theme.colorNeutralForegroundOnBrand};`,
    `  --ui-destructive: ${theme.colorStatusDangerBackground3};`,
    `  --ui-ring: ${theme.colorStrokeFocus2};`,
    `  --ui-ring-border: ${theme.colorStrokeFocus1};`,
    `  --ui-radius: ${theme.borderRadiusMedium};`,
    `  --ui-font-sans: ${theme.fontFamilyBase};`,
    `  --ui-font-mono: ${theme.fontFamilyMonospace};`,
  ];
}

export function generateTokensCss(): string {
  const lightVars = [...themeToCssVars(webLightTheme), ...buildUiSdkBridge(webLightTheme)].join(
    "\n",
  );
  const darkVars = [...themeToCssVars(webDarkTheme), ...buildUiSdkBridge(webDarkTheme)].join("\n");
  const hcVars = [
    ...themeToCssVars(teamsHighContrastTheme),
    ...buildUiSdkBridge(teamsHighContrastTheme),
  ].join("\n");

  return [
    "@layer fluent-tokens {",
    '  :root, :host, [data-fluent-theme="light"] {',
    "    color-scheme: light;",
    lightVars,
    "  }",
    '  [data-fluent-theme="dark"] {',
    "    color-scheme: dark;",
    darkVars,
    "  }",
    '  [data-fluent-theme="high-contrast"] {',
    "    color-scheme: dark;",
    hcVars,
    "  }",
    "}",
    "",
  ].join("\n");
}
