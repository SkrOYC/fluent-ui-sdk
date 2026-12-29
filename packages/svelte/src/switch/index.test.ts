import { cleanup, render, screen } from "@testing-library/svelte";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import SwitchFixture from "../../test/switch/SwitchFixture.svelte";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte Switch", () => {
  it("renders Fluent Switch variants, click toggle, and agent toggle", async () => {
    const agent = createAgent();
    render(SwitchFixture);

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
