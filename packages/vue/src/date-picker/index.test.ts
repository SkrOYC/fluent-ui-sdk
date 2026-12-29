import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, render } from "@testing-library/vue";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h } from "vue";
import { DatePicker } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("@fluent-ui-sdk/vue/date-picker", () => {
  it("renders Fluent date-picker attributes and updates date via agent", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(DatePicker, {
            "aria-label": "Start date",
            appearance: "filled-darker",
            size: "large",
            name: "start",
            defaultValue: "2026-10-10",
          });
      },
    });

    render(Host);

    const root = asInstance(document.querySelector('[data-fluent="date-picker"]'), HTMLElement);
    expect(root.getAttribute("data-appearance")).toBe("filled-darker");
    expect(root.getAttribute("data-size")).toBe("large");

    const hidden = asInstance(
      root.querySelector('input[type="hidden"][name="start"]'),
      HTMLInputElement,
    );
    expect(hidden.value).toBe("2026-10-10");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Start date", action: "setValue", args: ["2026-10-20"] }],
    });
    expect(res.ok).toBe(true);
    expect(hidden.value).toBe("2026-10-20");
  });
});
