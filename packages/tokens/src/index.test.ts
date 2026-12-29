import { describe, expect, it } from "vitest";
import { fluentThemes, generateTokensCss } from "./index.js";

describe("@fluent-ui-sdk/tokens", () => {
  it("exports all upstream Fluent 2 tokens for light, dark, and high-contrast themes", () => {
    const lightKeys = Object.keys(fluentThemes.light).toSorted();
    const darkKeys = Object.keys(fluentThemes.dark).toSorted();
    const hcKeys = Object.keys(fluentThemes["high-contrast"]).toSorted();

    expect(lightKeys.length).toBeGreaterThanOrEqual(450);
    expect(darkKeys).toEqual(lightKeys);
    expect(hcKeys.length).toBeGreaterThanOrEqual(450);
  });

  it("emits layered CSS custom properties and ui-sdk bridge tokens", () => {
    const css = generateTokensCss();
    expect(css).toContain("@layer fluent-tokens");
    expect(css).toContain("--colorBrandBackground:");
    expect(css).toContain("--ui-primary:");
    expect(css).toContain('[data-fluent-theme="dark"]');
    expect(css).toContain('[data-fluent-theme="high-contrast"]');
  });
});
