import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TagPicker, TagPickerControl, TagPickerTag, TagPickerTagRemove } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("@fluent-ui-sdk/react/tag-picker", () => {
  it("renders Fluent tag-picker attributes and updates tags via agent", async () => {
    const onValueChange = vi.fn<(...args: unknown[]) => void>();
    render(
      <TagPicker
        defaultValue={[{ id: "t1", type: "tag", value: "fluent", label: "Fluent" }]}
        onValueChange={onValueChange}
        renderToken={(token) => (
          <TagPickerTag appearance="brand" shape="circular">
            {token.label}
            <TagPickerTagRemove>×</TagPickerTagRemove>
          </TagPickerTag>
        )}
      >
        <TagPickerControl
          aria-label="Project tags"
          appearance="filled-darker"
          size="large"
          placeholder="Add tags"
        />
      </TagPicker>,
    );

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
    expect(onValueChange).toHaveBeenCalled();
  });
});
