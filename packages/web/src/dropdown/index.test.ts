import { describe, expect, it, afterEach } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import { applyFluentDropdownTrigger, applyFluentDropdownPart } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

let host: HTMLDivElement | undefined;

afterEach(() => {
  host?.remove();
  host = undefined;
});

describe("@fluent-ui-sdk/web/dropdown", () => {
  it("applies Fluent attributes and selects an option via agent", async () => {
    host = document.createElement("div");
    host.innerHTML = `
      <ui-select default-value="cat">
        <ui-select-label>Animal</ui-select-label>
        <ui-select-trigger><button type="button"><ui-select-value placeholder="Select"></ui-select-value></button></ui-select-trigger>
        <ui-select-content>
          <ui-select-list>
            <ui-select-item value="cat" label="Cat"><ui-select-item-text>Cat</ui-select-item-text></ui-select-item>
            <ui-select-item value="dog" label="Dog"><ui-select-item-text>Dog</ui-select-item-text></ui-select-item>
          </ui-select-list>
        </ui-select-content>
      </ui-select>
    `;
    document.body.appendChild(host);

    const triggerBtn = asInstance(host.querySelector("ui-select-trigger button"), HTMLElement);
    const content = asInstance(host.querySelector("ui-select-content"), HTMLElement);
    applyFluentDropdownTrigger(triggerBtn, { appearance: "filled-darker", size: "large" });
    applyFluentDropdownPart(content, "dropdown-content");

    expect(triggerBtn.getAttribute("data-fluent")).toBe("dropdown-trigger");
    expect(triggerBtn.getAttribute("data-appearance")).toBe("filled-darker");
    expect(triggerBtn.getAttribute("data-size")).toBe("large");

    const agent = createAgent();
    const res = await agent.act({ steps: [{ ref: "Animal", action: "setValue", args: ["dog"] }] });
    expect(res.ok, res.error?.message).toBe(true);
    expect(triggerBtn.textContent).toContain("Dog");
  });
});
