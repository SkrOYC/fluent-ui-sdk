import { within } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { applyFluentCheckbox } from "./index.js";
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

describe("@fluent-ui-sdk/web Checkbox", () => {
  it("registers ui-checkbox custom element with Fluent styling and agent toggle", async () => {
    await customElements.whenDefined("ui-checkbox");

    const agent = createAgent();
    container = document.createElement("div");
    container.innerHTML = `
      <ui-checkbox aria-label="Accept terms">
        <ui-checkbox-indicator>✓</ui-checkbox-indicator>
      </ui-checkbox>
    `;
    document.body.append(container);
    await Promise.resolve();

    const uiCheckbox = asInstance(container.querySelector("ui-checkbox"), HTMLElement);
    applyFluentCheckbox(uiCheckbox, { shape: "circular", size: "large" });

    const screen = within(container);
    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(checkbox.getAttribute("data-fluent")).toBe("checkbox");
    expect(checkbox.getAttribute("data-shape")).toBe("circular");
    expect(checkbox.getAttribute("data-size")).toBe("large");
    expect(checkbox.getAttribute("aria-checked")).toBe("false");

    const user = userEvent.setup();
    await user.click(checkbox);
    expect(checkbox.getAttribute("aria-checked")).toBe("true");

    const toggleResult = await agent.act({
      steps: [{ ref: "Accept terms", action: "toggle" }],
    });
    expect(toggleResult.ok, toggleResult.error?.message).toBe(true);
    expect(checkbox.getAttribute("aria-checked")).toBe("false");
  });
});
