import { render, type JSX } from "@solidjs/web";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button } from "./button/index.js";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHandle,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer/index.js";
import { Link } from "./link/index.js";
import { ColorSwatch, SwatchPicker, SwatchPickerGroup } from "./swatch-picker/index.js";
import { Tree, TreeItem, TreeItemLabel } from "./tree/index.js";

globalThis.__UI_SDK_STRICT__ = true;

let dispose: (() => void) | undefined;
let container: HTMLDivElement | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  container?.remove();
  container = undefined;
});

function mount(view: () => JSX.Element): HTMLDivElement {
  container = document.createElement("div");
  document.body.append(container);
  dispose = render(view, container);
  return container;
}

describe("@fluent-ui-sdk/solid Wave 4 adapter contracts", () => {
  it("strips Fluent props via omit() so appearance/size/shape do not leak as raw HTML attributes", () => {
    const root = mount(() => (
      <Button appearance="primary" size="large" shape="circular">
        Save
      </Button>
    ));
    const btn = root.querySelector('[data-fluent="button"]');
    expect(btn).not.toBeNull();
    expect(btn?.getAttribute("data-appearance")).toBe("primary");
    expect(btn?.getAttribute("data-size")).toBe("large");
    expect(btn?.getAttribute("data-shape")).toBe("circular");
    expect(btn?.hasAttribute("appearance")).toBe(false);
    expect(btn?.hasAttribute("size")).toBe(false);
    expect(btn?.hasAttribute("shape")).toBe(false);
  });

  it("renders disabled Link href as guarded anchor without href attribute", () => {
    const onClick = vi.fn<() => void>();
    const root = mount(() => (
      <Link
        href="https://example.invalid/solid"
        disabled
        data-testid="solid-docs-link"
        tabindex={0}
        onClick={onClick}
      >
        Solid Docs
      </Link>
    ));
    const anchor = root.querySelector("a[data-fluent='link']");
    expect(anchor).not.toBeNull();
    expect(anchor?.hasAttribute("href")).toBe(false);
    expect(anchor?.getAttribute("role")).toBe("link");
    expect(anchor?.getAttribute("aria-disabled")).toBe("true");
    expect(anchor?.getAttribute("data-testid")).toBe("solid-docs-link");
    expect(anchor?.getAttribute("tabindex")).toBe("0");
    anchor?.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders inline Drawer with aria-controls, omits Backdrop/Handle, and supports render props", async () => {
    const root = mount(() => (
      <Drawer type="inline" position="end">
        <DrawerTrigger>Toggle Inline</DrawerTrigger>
        <DrawerBackdrop />
        <DrawerHandle />
        <DrawerContent
          size="medium"
          separator
          data-testid="solid-inline-drawer"
          class={(state) => (state.open ? "solid-open" : "solid-closed")}
        >
          {(state) => (
            <>
              <DrawerTitle>Solid Inline</DrawerTitle>
              <DrawerDescription>Status: {state.open ? "open" : "closed"}</DrawerDescription>
              <DrawerClose>Close</DrawerClose>
            </>
          )}
        </DrawerContent>
      </Drawer>
    ));

    const trigger = root.querySelector<HTMLButtonElement>('[data-fluent="drawer-trigger"]');
    expect(trigger).not.toBeNull();
    expect(root.querySelector('[data-fluent="drawer-backdrop"]')).toBeNull();
    expect(root.querySelector('[data-fluent="drawer-handle"]')).toBeNull();

    trigger?.click();
    await Promise.resolve();
    const contentId = trigger?.getAttribute("aria-controls");
    expect(contentId).toBeTruthy();
    const content = contentId ? document.getElementById(contentId) : null;
    expect(content?.getAttribute("data-fluent")).toBe("drawer-content");
    expect(content?.getAttribute("data-type")).toBe("inline");
    expect(content?.getAttribute("data-testid")).toBe("solid-inline-drawer");
    expect(content?.classList.contains("solid-open")).toBe(true);
    const titleEl = content?.querySelector('[data-fluent="drawer-title"]');
    const descEl = content?.querySelector('[data-fluent="drawer-description"]');
    expect(titleEl?.id).toBeTruthy();
    expect(descEl?.id).toBeTruthy();
    expect(content?.getAttribute("aria-labelledby")).toBe(titleEl?.id);
    expect(content?.getAttribute("aria-describedby")).toBe(descEl?.id);

    const closeBtn = root.querySelector<HTMLButtonElement>('[data-fluent="drawer-close"]');
    closeBtn?.click();
    await Promise.resolve();
    expect(trigger?.getAttribute("aria-expanded")).toBe("false");
  });

  it("tags Tree and SwatchPicker with data-fluent attributes", () => {
    const root = mount(() => (
      <div>
        <Tree aria-label="Files">
          <TreeItem value="a">
            <TreeItemLabel>a.ts</TreeItemLabel>
          </TreeItem>
        </Tree>
        <SwatchPicker aria-label="Palette">
          <SwatchPickerGroup>
            <ColorSwatch value="#0f6cbd" aria-label="Blue" />
          </SwatchPickerGroup>
        </SwatchPicker>
      </div>
    ));
    expect(root.querySelector('[data-fluent="tree"]')).not.toBeNull();
    expect(root.querySelector('[data-fluent="swatch-picker"]')).not.toBeNull();
    expect(root.querySelector('[data-fluent="swatch-picker-swatch"]')).not.toBeNull();
  });
});
