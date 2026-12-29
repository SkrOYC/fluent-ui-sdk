import { describe, expect, it, afterEach } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import { applyFluentSelectTrigger, applyFluentSelectPart } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

let host: HTMLDivElement | undefined;

afterEach(() => {
  host?.remove();
  host = undefined;
});

describe("@fluent-ui-sdk/web/select", () => {
  it("applies Fluent attributes and selects an option via agent", async () => {
    host = document.createElement("div");
    host.innerHTML = `
      <ui-select default-value="red">
        <ui-select-label>Color</ui-select-label>
        <ui-select-trigger><button type="button"><ui-select-value placeholder="Choose"></ui-select-value></button></ui-select-trigger>
        <ui-select-content>
          <ui-select-list>
            <ui-select-item value="red" label="Red"><ui-select-item-text>Red</ui-select-item-text></ui-select-item>
            <ui-select-item value="blue" label="Blue"><ui-select-item-text>Blue</ui-select-item-text></ui-select-item>
          </ui-select-list>
        </ui-select-content>
      </ui-select>
    `;
    document.body.appendChild(host);

    const triggerBtn = asInstance(host.querySelector("ui-select-trigger button"), HTMLElement);
    const content = asInstance(host.querySelector("ui-select-content"), HTMLElement);
    applyFluentSelectTrigger(triggerBtn, { appearance: "filled-darker", size: "large" });
    applyFluentSelectPart(content, "select-content");

    expect(triggerBtn.getAttribute("data-fluent")).toBe("select-trigger");
    expect(triggerBtn.getAttribute("data-appearance")).toBe("filled-darker");
    expect(triggerBtn.getAttribute("data-size")).toBe("large");

    const agent = createAgent();
    const res = await agent.act({ steps: [{ ref: "Color", action: "setValue", args: ["blue"] }] });
    expect(res.ok, res.error?.message).toBe(true);
    expect(triggerBtn.textContent).toContain("Blue");
  });
});
