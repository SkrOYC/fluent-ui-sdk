import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createApp, h, nextTick } from "vue";
import { createAgent } from "../agent/index.js";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "./index.js";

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

let root: HTMLDivElement | undefined;
let cleanupApp: (() => void) | undefined;

afterEach(() => {
  cleanupApp?.();
  cleanupApp = undefined;
  root?.remove();
  root = undefined;
});

describe("@fluent-ui-sdk/vue Drawer", () => {
  it("opens/closes with Fluent size and side variants, and supports agent press", async () => {
    const agent = createAgent();
    root = document.createElement("div");
    document.body.append(root);

    const app = createApp({
      render: () =>
        h(Drawer, { type: "overlay", position: "end" }, () => [
          h(DrawerTrigger, null, () => "Open drawer"),
          h(DrawerBackdrop),
          h(DrawerContent, { size: "medium", separator: true }, () => [
            h(DrawerTitle, null, () => "Details"),
            h(DrawerDescription, null, () => "Inspect item properties."),
            h(DrawerClose, null, () => "Close"),
          ]),
        ]),
    });
    app.mount(root);
    cleanupApp = () => app.unmount();
    await nextTick();

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Open drawer" }));
    await nextTick();

    const drawer = document.querySelector<HTMLElement>("[data-fluent='drawer-content']");
    expect(drawer?.getAttribute("role")).toBe("dialog");
    expect(drawer?.hasAttribute("data-open")).toBe(true);
    expect(drawer?.dataset["size"]).toBe("medium");
    expect(drawer?.dataset["separator"]).toBe("true");
    expect(drawer?.dataset["side"]).toBe("right");

    await user.click(screen.getByRole("button", { name: "Close", hidden: true }));
    await nextTick();
    expect(document.querySelector("[data-fluent='drawer-content'][data-open]")).toBeNull();

    const openResult = await agent.act({
      steps: [{ ref: "Open drawer", action: "press" }],
    });
    await nextTick();
    expect(openResult.ok, openResult.error?.message).toBe(true);
    expect(document.querySelector("[data-fluent='drawer-content'][data-open]")).not.toBeNull();
  });
});
