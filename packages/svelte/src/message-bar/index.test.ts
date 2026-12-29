import { cleanup, render, screen } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import MessageBarFixture from "../../test/MessageBarFixture.svelte";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte MessageBar", () => {
  it("renders intent semantics and dismisses via agent action", async () => {
    const agent = createAgent();
    render(MessageBarFixture);

    const alert = screen.getByRole("alert");
    expect(alert.getAttribute("data-intent")).toBe("warning");

    const result = await agent.act({
      steps: [{ ref: "Storage warning", action: "dismiss" }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(alert.hasAttribute("data-dismissed")).toBe(true);
  });
});
