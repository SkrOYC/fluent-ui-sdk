import { describe, expect, it } from "vitest";
import { getImplementedComponents, parityManifest, parseParityManifest } from "./index.js";

describe("@fluent-ui-sdk/parity-spec", () => {
  it("declares a semver manifest version and tracks all 6 ui-sdk frameworks with unique component ids", () => {
    expect(parityManifest.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(parityManifest.frameworks).toEqual([
      "react",
      "svelte",
      "vue",
      "solid",
      "web",
      "angular",
    ]);
    const ids = parityManifest.components.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("declares agent, ssr, cssFile, and strategy entry expectations for every implemented component", () => {
    const implemented = getImplementedComponents();
    expect(implemented.map((c) => c.id)).toContain("button");
    expect(implemented.map((c) => c.id)).toContain("message-bar");
    for (const comp of implemented) {
      expect(typeof comp.ssr).toBe("boolean");
      expect(typeof comp.agent.supported).toBe("boolean");
      expect(["interactive", "read-only"]).toContain(comp.agent.mode);
      expect(comp.cssFile).toMatch(/\.css$/);
      expect(
        comp.strategy === "custom-primitive" ? comp.primitiveEntry : comp.uiSdkEntry,
      ).toBeTruthy();
    }
    const drawer = implemented.find((c) => c.id === "drawer");
    expect(drawer?.variants["position"]).toContain("top");
  });

  it("rejects manifests missing cssFile, primitiveEntry, or containing duplicate ids", () => {
    const baseComp = {
      id: "sample",
      upstreamName: "Sample",
      tier: 1,
      strategy: "custom-primitive",
      primitiveEntry: "sample",
      cssFile: "sample.css",
      status: "implemented",
      variants: {},
      agent: { supported: true, mode: "interactive" },
      ssr: true,
    };
    const baseManifest = {
      version: "1.0.0",
      upstreamPackage: "@fluentui/react-components",
      upstreamVersion: "9.75.3",
      uiSdkVersion: "0.1.0-beta.26",
      frameworks: ["react", "svelte", "vue", "solid", "web", "angular"],
      components: [baseComp],
    };

    expect(() => parseParityManifest(baseManifest)).not.toThrow();

    const { cssFile: _css, ...withoutCss } = baseComp;
    expect(() => parseParityManifest({ ...baseManifest, components: [withoutCss] })).toThrow(
      /cssFile/,
    );

    const { primitiveEntry: _prim, ...withoutPrim } = baseComp;
    expect(() => parseParityManifest({ ...baseManifest, components: [withoutPrim] })).toThrow(
      /primitiveEntry/,
    );

    expect(() =>
      parseParityManifest({ ...baseManifest, components: [baseComp, baseComp] }),
    ).toThrow(/duplicate component id/);
  });
});
