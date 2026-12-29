import { afterEach, describe, expect, it } from "vitest";
import "../input/index.js";
import { createAgent } from "../agent/index.js";
import { applyFluentField } from "./index.js";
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

describe("@fluent-ui-sdk/web Field", () => {
  it("registers ui-field, applies Fluent attributes, and links label to ui-input for agent fill", async () => {
    const agent = createAgent();
    expect(customElements.get("ui-field")).toBeDefined();

    container = document.createElement("div");
    container.innerHTML = `
      <ui-field>
        <ui-field-label>Work email</ui-field-label>
        <ui-input><input /></ui-input>
        <ui-field-description>Company domain</ui-field-description>
      </ui-field>
    `;
    document.body.append(container);
    await Promise.resolve();

    const fieldEl = asInstance(container.querySelector("ui-field"), HTMLElement);
    const input = asInstance(container.querySelector("input"), HTMLInputElement);
    applyFluentField(fieldEl, {
      orientation: "horizontal",
      size: "large",
      validationState: "error",
    });

    expect(fieldEl.dataset["fluent"]).toBe("field");
    expect(fieldEl.dataset["orientation"]).toBe("horizontal");
    expect(fieldEl.dataset["size"]).toBe("large");
    expect(fieldEl.dataset["validationState"]).toBe("error");

    const result = await agent.act({
      steps: [{ ref: "Work email", action: "setValue", args: ["ada@contoso.com"] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(input.value).toBe("ada@contoso.com");
  });
});
