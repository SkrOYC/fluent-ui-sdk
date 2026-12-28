import { within } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { applyFluentSwitch } from "./index.js";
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

describe("@fluent-ui-sdk/web Switch", () => {
  it("registers ui-switch custom element with Fluent styling and agent toggle", async () => {
    await customElements.whenDefined("ui-switch");

    const agent = createAgent();
    container = document.createElement("div");
    container.innerHTML = `
      <ui-switch aria-label="Dark mode">
        <ui-switch-thumb></ui-switch-thumb>
      </ui-switch>
    `;
    document.body.append(container);
    await Promise.resolve();

    const uiSwitch = asInstance(container.querySelector("ui-switch"), HTMLElement);
    applyFluentSwitch(uiSwitch, { labelPosition: "before" });

    const screen = within(container);
    const sw = screen.getByRole("switch", { name: "Dark mode" });
    expect(sw.getAttribute("data-fluent")).toBe("switch");
    expect(sw.getAttribute("data-label-position")).toBe("before");
    expect(sw.getAttribute("aria-checked")).toBe("false");

    const user = userEvent.setup();
    await user.click(sw);
    expect(sw.getAttribute("aria-checked")).toBe("true");

    const toggleResult = await agent.act({
      steps: [{ ref: "Dark mode", action: "toggle" }],
    });
    expect(toggleResult.ok, toggleResult.error?.message).toBe(true);
    expect(sw.getAttribute("aria-checked")).toBe("false");
  });
});
