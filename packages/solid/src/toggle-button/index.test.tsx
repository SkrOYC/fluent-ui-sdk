import { render } from "@solidjs/web";
import { within } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { ToggleButton } from "./index.js";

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

describe("@fluent-ui-sdk/solid ToggleButton", () => {
  it("toggles aria-pressed via click and agent action", async () => {
    const agent = createAgent();
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <ToggleButton appearance="subtle" size="small">
          Mute audio
        </ToggleButton>
      ),
      container,
    );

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
