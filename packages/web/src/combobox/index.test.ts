import { describe, expect, it, afterEach } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import { applyFluentComboboxInput, applyFluentComboboxPart } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

let host: HTMLDivElement | undefined;

afterEach(() => {
  host?.remove();
  host = undefined;
});

describe("@fluent-ui-sdk/web/combobox", () => {
  it("applies Fluent attributes and selects an option via agent", async () => {
    host = document.createElement("div");
    host.innerHTML = `
      <ui-combobox default-value="apple">
        <ui-combobox-label>Fruit</ui-combobox-label>
        <ui-combobox-input><input type="text" placeholder="Search" /></ui-combobox-input>
        <ui-combobox-trigger><button type="button">v</button></ui-combobox-trigger>
        <ui-combobox-content>
          <ui-combobox-list>
            <ui-combobox-item value="apple" label="Apple"><ui-combobox-item-text>Apple</ui-combobox-item-text></ui-combobox-item>
            <ui-combobox-item value="banana" label="Banana"><ui-combobox-item-text>Banana</ui-combobox-item-text></ui-combobox-item>
          </ui-combobox-list>
        </ui-combobox-content>
      </ui-combobox>
    `;
    document.body.appendChild(host);

    const inputEl = asInstance(host.querySelector("ui-combobox-input input"), HTMLInputElement);
    const content = asInstance(host.querySelector("ui-combobox-content"), HTMLElement);
    applyFluentComboboxInput(inputEl, { appearance: "filled-darker", size: "large" });
    applyFluentComboboxPart(content, "combobox-content");

    expect(inputEl.getAttribute("data-fluent")).toBe("combobox-input");
    expect(inputEl.getAttribute("data-appearance")).toBe("filled-darker");
    expect(inputEl.getAttribute("data-size")).toBe("large");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Fruit", action: "setValue", args: ["banana"] }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    expect(inputEl.value).toBe("Banana");
  });
});
