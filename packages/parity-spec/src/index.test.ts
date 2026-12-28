import { describe, expect, it } from "vitest";
import { getImplementedComponents, parityManifest } from "./index.js";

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

  it("declares agent and ssr expectations for every implemented component", () => {
    const implemented = getImplementedComponents();
    expect(implemented.map((c) => c.id)).toContain("button");
    expect(implemented.map((c) => c.id)).toContain("message-bar");
    for (const comp of implemented) {
      expect(typeof comp.ssr).toBe("boolean");
      expect(typeof comp.agent.supported).toBe("boolean");
      expect(["interactive", "read-only"]).toContain(comp.agent.mode);
    }
  });
});
