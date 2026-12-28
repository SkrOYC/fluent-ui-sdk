import { cleanup, render, screen } from "@testing-library/svelte";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import ToggleButtonFixture from "../../test/ToggleButtonFixture.svelte";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte ToggleButton", () => {
  it("toggles aria-pressed via click and agent action", async () => {
    const agent = createAgent();
    render(ToggleButtonFixture);

    const toggle = screen.getByRole("button", { name: "Mute audio" });
    expect(toggle.getAttribute("data-fluent")).toBe("toggle-button");
    expect(toggle.getAttribute("data-appearance")).toBe("subtle");
    expect(toggle.getAttribute("data-size")).toBe("small");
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
