import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { applyFluentRadio, applyFluentRadioGroup } from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

let container: HTMLDivElement | undefined;

afterEach(() => {
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/web RadioGroup", () => {
  it("registers ui-radio-group and ui-radio with Fluent styling and agent select", async () => {
    const agent = createAgent();
    expect(customElements.get("ui-radio-group")).toBeDefined();
    expect(customElements.get("ui-radio")).toBeDefined();

    container = document.createElement("div");
    container.innerHTML = `
      <ui-radio-group aria-label="Theme" default-value="light">
        <ui-radio value="light" aria-label="Light"><ui-radio-indicator></ui-radio-indicator></ui-radio>
        <ui-radio value="dark" aria-label="Dark"><ui-radio-indicator></ui-radio-indicator></ui-radio>
      </ui-radio-group>
    `;
    document.body.append(container);
    await Promise.resolve();

    const group = asInstance(container.querySelector("ui-radio-group"), HTMLElement);
    const radios = container.querySelectorAll("ui-radio");
    applyFluentRadioGroup(group, { layout: "horizontal" });
    radios.forEach((r) => applyFluentRadio(asInstance(r, HTMLElement)));

    expect(group.dataset["fluent"]).toBe("radio-group");
    expect(group.dataset["layout"]).toBe("horizontal");

    const result = await agent.act({
      steps: [{ ref: "Theme", action: "setValue", args: ["dark"] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(radios[1]?.getAttribute("aria-checked")).toBe("true");
  });
});
