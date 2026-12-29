import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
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

afterEach(cleanup);

describe("@fluent-ui-sdk/react Wave 4 adapter contracts", () => {
  it("guards disabled Link href navigation and sets role='link' + aria-disabled", async () => {
    const onClick = vi.fn<() => void>();
    render(
      <Link href="https://example.invalid/docs" disabled onClick={onClick}>
        Disabled Docs
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Disabled Docs" });
    expect(link.tagName).toBe("A");
    expect(link.hasAttribute("href")).toBe(false);
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(link.getAttribute("data-fluent")).toBe("link");

    const user = userEvent.setup();
    await user.click(link);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders inline Drawer with aria-controls, omits Backdrop/Handle, and supports render props", async () => {
    render(
      <Drawer type="inline" position="end">
        <DrawerTrigger>Toggle Inline</DrawerTrigger>
        <DrawerBackdrop />
        <DrawerHandle />
        <DrawerContent
          size="large"
          separator
          style={{ minWidth: "240px" }}
          className={(state) => (state.open ? "is-open" : "is-closed")}
        >
          {(state) => (
            <>
              <DrawerTitle>Inline Details</DrawerTitle>
              <DrawerDescription>State: {state.open ? "open" : "closed"}</DrawerDescription>
              <DrawerClose>Dismiss</DrawerClose>
            </>
          )}
        </DrawerContent>
      </Drawer>,
    );

    const trigger = screen.getByRole("button", { name: "Toggle Inline" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(document.querySelector('[data-fluent="drawer-backdrop"]')).toBeNull();
    expect(document.querySelector('[data-fluent="drawer-handle"]')).toBeNull();

    const user = userEvent.setup();
    await user.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    const contentId = trigger.getAttribute("aria-controls");
    expect(contentId).toBeTruthy();

    const content = contentId ? document.getElementById(contentId) : null;
    expect(content).not.toBeNull();
    expect(content?.getAttribute("data-fluent")).toBe("drawer-content");
    expect(content?.getAttribute("data-type")).toBe("inline");
    expect(content?.getAttribute("data-size")).toBe("large");
    expect(content?.getAttribute("data-separator")).toBe("true");
    expect(content?.classList.contains("is-open")).toBe(true);
    expect(content?.style.minWidth).toBe("240px");
    expect(content?.getAttribute("aria-labelledby")).toBeTruthy();
    expect(content?.getAttribute("aria-describedby")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("tags Tree and SwatchPicker with data-fluent attributes", () => {
    const { container } = render(
      <div>
        <Tree aria-label="Explorer">
          <TreeItem value="src">
            <TreeItemLabel>src</TreeItemLabel>
          </TreeItem>
        </Tree>
        <SwatchPicker aria-label="Colors">
          <SwatchPickerGroup>
            <ColorSwatch value="#0f6cbd" aria-label="Blue" />
          </SwatchPickerGroup>
        </SwatchPicker>
      </div>,
    );

    expect(container.querySelector('[data-fluent="tree"]')).not.toBeNull();
    expect(container.querySelector('[data-fluent="swatch-picker"]')).not.toBeNull();
    expect(container.querySelector('[data-fluent="swatch-picker-swatch"]')).not.toBeNull();
  });
});
