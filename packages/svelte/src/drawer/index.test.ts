import { cleanup, render, screen } from "@testing-library/svelte";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import DrawerFixture from "../../test/drawer/DrawerFixture.svelte";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte Drawer", () => {
  it("supports bind:open, Fluent size/side variants, open/close, and agent press", async () => {
    const agent = createAgent();
    render(DrawerFixture);

    const state = screen.getByTestId("state");
    expect(state.textContent).toBe("closed");

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Open drawer" }));

    const drawer = document.querySelector<HTMLElement>("[data-fluent='drawer-content']");
    expect(state.textContent).toBe("open");
    expect(drawer?.getAttribute("role")).toBe("dialog");
    expect(drawer?.hasAttribute("data-open")).toBe(true);
    expect(drawer?.dataset["size"]).toBe("medium");
    expect(drawer?.dataset["separator"]).toBe("true");
    expect(drawer?.dataset["side"]).toBe("right");

    await user.click(screen.getByRole("button", { name: "Close", hidden: true }));
    expect(state.textContent).toBe("closed");

    const openResult = await agent.act({
      steps: [{ ref: "Open drawer", action: "press" }],
    });
    expect(openResult.ok, openResult.error?.message).toBe(true);
    expect(state.textContent).toBe("open");
  });
});
