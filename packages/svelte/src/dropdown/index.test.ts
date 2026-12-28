import { describe, expect, it } from "vitest";
import { mount, unmount, flushSync } from "svelte";
import { createAgent } from "@ui-sdk/core/agent";
import DropdownFixture from "../../test/dropdown/DropdownFixture.svelte";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

describe("@fluent-ui-sdk/svelte/dropdown", () => {
  it("renders Fluent data attributes and selects an option via agent", async () => {
    const target = document.createElement("div");
    document.body.appendChild(target);
    const app = mount(DropdownFixture, { target });
    flushSync();

    try {
      const trigger = target.querySelector('[data-fluent="dropdown-trigger"]');
      expect(trigger).not.toBeNull();
      expect(trigger?.getAttribute("data-appearance")).toBe("filled-darker");
      expect(trigger?.getAttribute("data-size")).toBe("large");
      expect(trigger?.textContent).toContain("Cat");

      const agent = createAgent();
      const res = await agent.act({ steps: [{ ref: "Animal", action: "setValue", args: ["dog"] }] });
      expect(res.ok, res.error?.message).toBe(true);
      flushSync();
      expect(trigger?.textContent).toContain("Dog");
    } finally {
      unmount(app);
      target.remove();
    }
  });
});
