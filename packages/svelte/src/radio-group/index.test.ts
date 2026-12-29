import { cleanup, render, screen } from "@testing-library/svelte";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import RadioGroupFixture from "../../test/radio-group/RadioGroupFixture.svelte";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte RadioGroup", () => {
  it("renders Fluent variants, supports bind:value, click selection, and agent select", async () => {
    const agent = createAgent();
    render(RadioGroupFixture);

    const group = screen.getByRole("radiogroup", { name: "Theme" });
    const light = screen.getByRole("radio", { name: "Light" });
    const dark = screen.getByRole("radio", { name: "Dark" });
    const out = screen.getByTestId("val");

    expect(group.dataset["fluent"]).toBe("radio-group");
    expect(group.dataset["layout"]).toBe("horizontal");
    expect(out.textContent).toBe("light");

    const user = userEvent.setup();
    await user.click(dark);
    expect(dark.getAttribute("aria-checked")).toBe("true");
    expect(out.textContent).toBe("dark");

    const result = await agent.act({
      steps: [{ ref: "Theme", action: "setValue", args: ["light"] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(light.getAttribute("aria-checked")).toBe("true");
  });
});
