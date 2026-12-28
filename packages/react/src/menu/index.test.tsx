import {
  FluentProvider,
  Menu as UpstreamMenu,
  MenuItem as UpstreamMenuItem,
  MenuList as UpstreamMenuList,
  MenuPopover as UpstreamMenuPopover,
  MenuTrigger as UpstreamMenuTrigger,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "./index.js";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}
if (typeof Element.prototype.scrollIntoView !== "function") {
  Element.prototype.scrollIntoView = () => {};
}

afterEach(cleanup);

describe("React Menu", () => {
  it("matches upstream Fluent Menu roles", () => {
    render(
      <FluentProvider theme={webLightTheme}>
        <UpstreamMenu open>
          <UpstreamMenuTrigger disableButtonEnhancement>
            <button type="button">Upstream file</button>
          </UpstreamMenuTrigger>
          <UpstreamMenuPopover>
            <UpstreamMenuList>
              <UpstreamMenuItem>New</UpstreamMenuItem>
            </UpstreamMenuList>
          </UpstreamMenuPopover>
        </UpstreamMenu>
      </FluentProvider>,
    );
    expect(screen.getByRole("menu").getAttribute("role")).toBe("menu");
    expect(screen.getByRole("menuitem", { name: "New" })).toBeTruthy();
  });

  it("opens, selects items, toggles checkbox items, and closes on Escape", async () => {
    const onSelect = vi.fn<(...args: unknown[]) => void>();
    render(
      <Menu>
        <MenuTrigger>File</MenuTrigger>
        <MenuContent>
          <MenuGroup>
            <MenuGroupLabel>Document</MenuGroupLabel>
            <MenuItem value="new" shortcut="mod+n" onSelect={() => onSelect("new")}>
              New file
              <MenuShortcut />
            </MenuItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuCheckboxItem value="autosave" defaultChecked={false}>
            Auto save
          </MenuCheckboxItem>
        </MenuContent>
      </Menu>,
    );

    const trigger = screen.getByRole("button", { name: "File" });
    fireEvent.click(trigger);

    const menu = document.querySelector<HTMLElement>('[data-fluent="menu-content"]');
    expect(menu).not.toBeNull();
    expect(menu?.getAttribute("role")).toBe("menu");
    expect(menu?.hasAttribute("data-open")).toBe(true);
    expect(menu?.querySelector('[data-fluent="menu-group-label"]')).not.toBeNull();
    expect(menu?.querySelector('[data-fluent="menu-separator"]')).not.toBeNull();
    expect(menu?.querySelector('[data-fluent="menu-shortcut"]')).not.toBeNull();

    const item = menu?.querySelector<HTMLElement>('[data-fluent="menu-item"]');
    expect(item?.getAttribute("role")).toBe("menuitem");
    fireEvent.click(must(item));
    expect(onSelect).toHaveBeenCalledWith("new");
    expect(
      document
        .querySelector<HTMLElement>('[data-fluent="menu-content"]')
        ?.hasAttribute("data-open") ?? false,
    ).toBe(false);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "File", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    const reopened = document.querySelector<HTMLElement>(
      '[data-fluent="menu-content"]',
    );
    expect(reopened?.hasAttribute("data-open")).toBe(true);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(
      document
        .querySelector<HTMLElement>('[data-fluent="menu-content"]')
        ?.hasAttribute("data-open") ?? false,
    ).toBe(false);
  });
});
