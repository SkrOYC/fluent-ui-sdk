import { within } from "@testing-library/dom";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import "./index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

let container: HTMLDivElement | undefined;

afterEach(() => {
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/web MessageBar", () => {
  it("registers fluent-message-bar and dismisses via agent action", async () => {
    await customElements.whenDefined("fluent-message-bar");
    const agent = createAgent();
    container = document.createElement("div");
    container.innerHTML = `
      <fluent-message-bar intent="warning" aria-label="Quota warning">
        <fluent-message-bar-body>
          <fluent-message-bar-title>Quota low</fluent-message-bar-title>
          Upgrade storage soon.
        </fluent-message-bar-body>
        <fluent-message-bar-actions>
          <fluent-message-bar-dismiss>
            <button aria-label="Dismiss quota">×</button>
          </fluent-message-bar-dismiss>
        </fluent-message-bar-actions>
      </fluent-message-bar>
    `;
    document.body.append(container);
    await Promise.resolve();

    const screen = within(container);
    const alert = screen.getByRole("alert");
    expect(alert.getAttribute("data-intent")).toBe("warning");

    const result = await agent.act({
      steps: [{ ref: "Quota warning", action: "dismiss" }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(alert.hasAttribute("data-dismissed")).toBe(true);
  });
});
