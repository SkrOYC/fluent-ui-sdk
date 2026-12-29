import {
  DrawerBody as UpstreamDrawerBody,
  DrawerHeader as UpstreamDrawerHeader,
  DrawerHeaderTitle as UpstreamDrawerHeaderTitle,
  FluentProvider,
  OverlayDrawer as UpstreamOverlayDrawer,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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

afterEach(cleanup);

describe("@fluent-ui-sdk/react Drawer", () => {
  it("matches upstream Fluent UI v9 Drawer dialog role, opens/closes with Fluent size variants, and supports agent press", async () => {
    const agent = createAgent();
    render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamOverlayDrawer open position="start">
            <UpstreamDrawerHeader>
              <UpstreamDrawerHeaderTitle>Upstream drawer</UpstreamDrawerHeaderTitle>
            </UpstreamDrawerHeader>
            <UpstreamDrawerBody>Upstream content</UpstreamDrawerBody>
          </UpstreamOverlayDrawer>
        </FluentProvider>

        <Drawer type="overlay" position="end">
          <DrawerTrigger>Open drawer</DrawerTrigger>
          <DrawerBackdrop />
          <DrawerContent size="medium" separator>
            <DrawerTitle>Details</DrawerTitle>
            <DrawerDescription>Inspect item properties.</DrawerDescription>
            <DrawerClose>Close</DrawerClose>
          </DrawerContent>
        </Drawer>
      </div>,
    );

    const upstream = screen.getByRole("dialog");
    expect(upstream.getAttribute("role")).toBe("dialog");

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Open drawer" }));

    const drawer = document.querySelector<HTMLElement>("[data-fluent='drawer-content']");
    expect(drawer).not.toBeNull();
    expect(drawer?.getAttribute("role")).toBe(upstream.getAttribute("role"));
    expect(drawer?.hasAttribute("data-open")).toBe(true);
    expect(drawer?.dataset["size"]).toBe("medium");
    expect(drawer?.dataset["separator"]).toBe("true");
    expect(drawer?.dataset["side"]).toBe("right");

    const title = screen.getByText("Details");
    const desc = screen.getByText("Inspect item properties.");
    expect(drawer?.getAttribute("aria-labelledby")).toBe(title.id);
    expect(drawer?.getAttribute("aria-describedby")).toBe(desc.id);

    await user.click(screen.getByRole("button", { name: "Close", hidden: true }));
    expect(document.querySelector("[data-fluent='drawer-content'][data-open]")).toBeNull();

    const openResult = await agent.act({
      steps: [{ ref: "Open drawer", action: "press" }],
    });
    expect(openResult.ok, openResult.error?.message).toBe(true);
    expect(document.querySelector("[data-fluent='drawer-content'][data-open]")).not.toBeNull();
  });
});
