import { cleanup, render, screen } from "@testing-library/svelte";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import InputFixture from "../../test/input/InputFixture.svelte";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte Input", () => {
  it("renders Fluent Input variants, typing, and agent fill", async () => {
    const agent = createAgent();
    render(InputFixture);

    const input = asInstance(
      screen.getByRole("textbox", {
        name: "Project name",
      }),
      HTMLInputElement,
    );
    expect(input.getAttribute("data-fluent")).toBe("input");
    expect(input.getAttribute("data-appearance")).toBe("filled-darker");
    expect(input.getAttribute("data-size")).toBe("small");

    const user = userEvent.setup();
    await user.type(input, "Svelte");
    expect(input.value).toBe("Svelte");

    const fillResult = await agent.act({
      steps: [{ ref: "Project name", action: "setValue", args: ["Fluent Svelte"] }],
    });
    expect(fillResult.ok, fillResult.error?.message).toBe(true);
    expect(input.value).toBe("Fluent Svelte");
  });
});
