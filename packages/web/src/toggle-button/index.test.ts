import { within } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { applyFluentToggleButton } from "./index.js";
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

describe("@fluent-ui-sdk/web ToggleButton", () => {
  it("registers ui-toggle with Fluent attributes and agent toggle", async () => {
    await customElements.whenDefined("ui-toggle");
    const agent = createAgent();
    container = document.createElement("div");
    container.innerHTML = `<ui-toggle><button>Mute audio</button></ui-toggle>`;
    document.body.append(container);
    await Promise.resolve();

    const nativeToggle = asInstance(container.querySelector("ui-toggle button"), HTMLElement);
    applyFluentToggleButton(nativeToggle, {
      appearance: "subtle",
      size: "small",
    });

    const screen = within(container);
    const toggle = screen.getByRole("button", { name: "Mute audio" });
    expect(toggle.getAttribute("data-fluent")).toBe("toggle-button");
    expect(toggle.getAttribute("data-appearance")).toBe("subtle");
    expect(toggle.getAttribute("aria-pressed")).toBe("false");

    const user = userEvent.setup();
    await user.click(toggle);
    expect(toggle.getAttribute("aria-pressed")).toBe("true");

    const result = await agent.act({
      steps: [{ ref: "Mute audio", action: "toggle" }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
  });
});
