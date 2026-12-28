import { cleanup, render, screen } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import FieldFixture from "../../test/field/FieldFixture.svelte";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte Field", () => {
  it("associates FieldLabel with Input, applies Fluent variants, and supports agent fill", async () => {
    const agent = createAgent();
    render(FieldFixture);

    const input = screen.getByRole("textbox", { name: "Work email" }) as HTMLInputElement;
    const fieldEl = input.closest('[data-fluent="field"]') as HTMLElement;

    expect(fieldEl.dataset.orientation).toBe("horizontal");
    expect(fieldEl.dataset.size).toBe("large");
    expect(fieldEl.dataset.validationState).toBe("error");
    expect(input.getAttribute("aria-invalid")).toBe("true");

    const result = await agent.act({
      steps: [{ ref: "Work email", action: "setValue", args: ["ada@contoso.com"] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(input.value).toBe("ada@contoso.com");
  });
});
