import { describe, expect, it } from "vitest";
import { mount, unmount, flushSync } from "svelte";
import { createAgent } from "@ui-sdk/core/agent";
import ComboboxFixture from "../../test/combobox/ComboboxFixture.svelte";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

describe("@fluent-ui-sdk/svelte/combobox", () => {
  it("renders Fluent data attributes and selects an option via agent", async () => {
    const target = document.createElement("div");
    document.body.appendChild(target);
    const app = mount(ComboboxFixture, { target });
    flushSync();

    try {
      const input = target.querySelector('[data-fluent="combobox-input"]') as HTMLInputElement;
      expect(input).not.toBeNull();
      expect(input.getAttribute("data-appearance")).toBe("filled-darker");
      expect(input.getAttribute("data-size")).toBe("large");

      const agent = createAgent();
      const res = await agent.act({ steps: [{ ref: "Fruit", action: "setValue", args: ["banana"] }] });
      expect(res.ok, res.error?.message).toBe(true);
      flushSync();
      expect(input.value).toBe("Banana");
    } finally {
      unmount(app);
      target.remove();
    }
  });
});
