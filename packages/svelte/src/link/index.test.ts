import { cleanup, render, screen } from "@testing-library/svelte";
import userEvent from "@testing-library/user-event";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it, vi } from "vitest";
import LinkFixture from "../../test/link/LinkFixture.svelte";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte Link", () => {
  it("renders Fluent Link with variants, click activation, and agent press", async () => {
    const user = userEvent.setup();
    const onclick = vi.fn<(...args: unknown[]) => void>();
    render(LinkFixture, { props: { onclick } });

    const linkEl = screen.getByRole("button", { name: "Learn more" });
    expect(linkEl.dataset["fluent"]).toBe("link");
    expect(linkEl.dataset["appearance"]).toBe("subtle");
    expect(linkEl.dataset["inline"]).toBe("true");

    await user.click(linkEl);
    expect(onclick).toHaveBeenCalledTimes(1);

    const agent = createAgent();
    const result = await agent.act({
      steps: [{ ref: "Learn more", action: "press" }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(onclick).toHaveBeenCalledTimes(2);
  });
});
