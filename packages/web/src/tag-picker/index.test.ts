import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import { applyFluentTagPickerControl } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("@fluent-ui-sdk/web/tag-picker", () => {
  it("applies Fluent tag-picker attributes and updates tags via agent", async () => {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <ui-token-input>
        <ui-token-input-editor aria-label="Project tags" placeholder="Add tags"></ui-token-input-editor>
      </ui-token-input>
    `;
    document.body.append(wrapper);
    await Promise.resolve();

    const control = asInstance(wrapper.querySelector("ui-token-input-editor"), HTMLElement);
    applyFluentTagPickerControl(control, { appearance: "filled-darker", size: "large" });

    expect(control.getAttribute("data-fluent")).toBe("tag-picker-control");
    expect(control.getAttribute("data-appearance")).toBe("filled-darker");
    expect(control.getAttribute("data-size")).toBe("large");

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
