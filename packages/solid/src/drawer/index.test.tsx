import { render } from "@solidjs/web";
import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { flush } from "solid-js";
import { afterEach, describe, expect, it } from "vitest";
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

let dispose: (() => void) | undefined;
let container: HTMLDivElement | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/solid Drawer", () => {
  it("opens/closes with Fluent size and side variants, and supports agent press", async () => {
    const agent = createAgent();
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <Drawer type="overlay" position="end">
          <DrawerTrigger>Open drawer</DrawerTrigger>
          <DrawerBackdrop />
          <DrawerContent size="medium" separator>
            <DrawerTitle>Details</DrawerTitle>
            <DrawerDescription>Inspect item properties.</DrawerDescription>
            <DrawerClose>Close</DrawerClose>
          </DrawerContent>
        </Drawer>
      ),
      container,
    );
    flush();

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Open drawer" }));
    flush();

    const drawer = document.querySelector<HTMLElement>("[data-fluent='drawer-content']");
    expect(drawer?.getAttribute("role")).toBe("dialog");
    expect(drawer?.hasAttribute("data-open")).toBe(true);
    expect(drawer?.dataset["size"]).toBe("medium");
    expect(drawer?.dataset["separator"]).toBe("true");
    expect(drawer?.dataset["side"]).toBe("right");

    await user.click(screen.getByRole("button", { name: "Close", hidden: true }));
    flush();
    expect(document.querySelector("[data-fluent='drawer-content'][data-open]")).toBeNull();

    const openResult = await agent.act({
      steps: [{ ref: "Open drawer", action: "press" }],
    });
    flush();
    expect(openResult.ok, openResult.error?.message).toBe(true);
    expect(document.querySelector("[data-fluent='drawer-content'][data-open]")).not.toBeNull();
  });
});
