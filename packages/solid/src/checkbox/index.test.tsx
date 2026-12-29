import { render } from "@solidjs/web";
import { within } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { Checkbox, CheckboxIndicator } from "./index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

let dispose: (() => void) | undefined;
let container: HTMLDivElement | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/solid Checkbox", () => {
  it("renders Fluent Checkbox variants, click toggle, and agent toggle", async () => {
    const agent = createAgent();
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <Checkbox shape="circular" size="large" aria-label="Accept terms">
          <CheckboxIndicator>✓</CheckboxIndicator>
        </Checkbox>
      ),
      container,
    );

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
