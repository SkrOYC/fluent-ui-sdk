import { cleanup, render, screen } from "@testing-library/svelte";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import DialogFixture from "../../test/dialog/DialogFixture.svelte";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte Dialog", () => {
  it("supports bind:open, opens via trigger, closes via close button and Escape, and supports agent press", async () => {
    const agent = createAgent();
    render(DialogFixture);

    const state = screen.getByTestId("state");
    expect(state.textContent).toBe("closed");

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Open dialog" }));

    const dialog = document.querySelector<HTMLElement>("[data-fluent='dialog-content']");
    expect(state.textContent).toBe("open");
    expect(dialog?.getAttribute("role")).toBe("dialog");
    expect(dialog?.hasAttribute("data-open")).toBe(true);

    const title = screen.getByText("Delete item");
    const desc = screen.getByText("This action cannot be undone.");
    expect(title.dataset["fluent"]).toBe("dialog-title");
    expect(desc.dataset["fluent"]).toBe("dialog-description");
    expect(dialog?.getAttribute("aria-labelledby")).toBe(title.id);
    expect(dialog?.getAttribute("aria-describedby")).toBe(desc.id);

    await user.click(screen.getByRole("button", { name: "Close", hidden: true }));
    expect(state.textContent).toBe("closed");
    expect(document.querySelector("[data-fluent='dialog-content'][data-open]")).toBeNull();

    const openResult = await agent.act({
      steps: [{ ref: "Open dialog", action: "press" }],
    });
    expect(openResult.ok, openResult.error?.message).toBe(true);
    expect(state.textContent).toBe("open");

    await user.keyboard("{Escape}");
    expect(state.textContent).toBe("closed");
  });
});
