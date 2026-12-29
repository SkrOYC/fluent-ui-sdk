import { createAgent } from "@ui-sdk/core/agent";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
import { afterEach, describe, expect, it } from "vitest";
import { TagPicker, TagPickerControl, TagPickerTag, TagPickerTagRemove } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

let dispose: (() => void) | undefined;
let container: HTMLDivElement | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/solid/tag-picker", () => {
  it("renders Fluent tag-picker attributes and updates tags via agent", async () => {
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <TagPicker
          defaultValue={[{ id: "t1", type: "tag", value: "fluent", label: "Fluent" }]}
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
        </TagPicker>
      ),
      container,
    );
    flush();

    const control = asInstance(
      container.querySelector('[data-fluent="tag-picker-control"]'),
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
    flush();
    expect(res.ok).toBe(true);
    expect(control.textContent).toContain("Design");
  });
});
