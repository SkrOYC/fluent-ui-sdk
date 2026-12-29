import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, render } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import TagPickerFixture from "../../test/tag-picker/TagPickerFixture.svelte";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("@fluent-ui-sdk/svelte/tag-picker", () => {
  it("renders Fluent tag-picker attributes and updates tags via agent", async () => {
    render(TagPickerFixture);

    const control = asInstance(
      document.querySelector('[data-fluent="tag-picker-control"]'),
      HTMLElement,
    );
    expect(control.getAttribute("data-appearance")).toBe("filled-darker");
    expect(control.getAttribute("data-size")).toBe("large");
    expect(control.textContent).toContain("Fluent");

    const agent = createAgent();
    const res = await agent.act({
      steps: [
        {
          ref: "Project tags",
          action: "insert",
          args: [{ id: "t2", type: "tag", value: "design", label: "Design" }],
        },
      ],
    });
    expect(res.ok).toBe(true);
    expect(control.textContent).toContain("Design");
  });
});
