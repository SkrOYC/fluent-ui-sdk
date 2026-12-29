import { cleanup, render } from "@testing-library/vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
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

afterEach(cleanup);

describe("@fluent-ui-sdk/vue Wave 4 adapter contracts", () => {
  it("guards disabled Link href navigation and supports array click listeners", () => {
    const clickA = vi.fn<() => void>();
    const clickB = vi.fn<() => void>();
    const { container } = render(
      defineComponent({
        render() {
          return h(
            Link,
            {
              href: "https://example.invalid/vue",
              disabled: true,
              onClick: [clickA, clickB],
            },
            () => "Disabled Vue Link",
          );
        },
      }),
    );

    const anchor = container.querySelector("a[data-fluent='link']");
    expect(anchor).not.toBeNull();
    expect(anchor?.hasAttribute("href")).toBe(false);
    expect(anchor?.getAttribute("role")).toBe("link");
    expect(anchor?.getAttribute("aria-disabled")).toBe("true");
    anchor?.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    expect(clickA).not.toHaveBeenCalled();
    expect(clickB).not.toHaveBeenCalled();
  });

  it("supports inline Drawer with keep-mounted and reactive type switching", async () => {
    const drawerType = ref<"inline" | "overlay">("inline");
    const { container } = render(
      defineComponent({
        setup() {
          return () =>
            h(
              Drawer,
              { type: drawerType.value, position: "end" },
              {
                default: () => [
                  h(DrawerTrigger, null, () => "Toggle Vue Drawer"),
                  h(DrawerBackdrop),
                  h(DrawerHandle),
                  h(
                    DrawerContent,
                    { size: "medium", "keep-mounted": true },
                    {
                      default: () => [
                        h(DrawerTitle, null, () => "Vue Inline"),
                        h(DrawerDescription, null, () => "Details"),
                        h(DrawerClose, null, () => "Close"),
                      ],
                    },
                  ),
                ],
              },
            );
        },
      }),
    );

    expect(container.querySelector('[data-fluent="drawer-backdrop"]')).toBeNull();
    expect(container.querySelector('[data-fluent="drawer-handle"]')).toBeNull();
    const content = container.querySelector('[data-fluent="drawer-content"]');
    expect(content).not.toBeNull();
    expect(content?.getAttribute("data-type")).toBe("inline");

    const trigger = container.querySelector<HTMLButtonElement>('[data-fluent="drawer-trigger"]');
    trigger?.click();
    await nextTick();
    expect(trigger?.getAttribute("aria-expanded")).toBe("true");

    drawerType.value = "overlay";
    await nextTick();
    expect(document.querySelector('[data-fluent="drawer-backdrop"]')).not.toBeNull();
  });

  it("forwards custom attributes cleanly and tags Tree and SwatchPicker", () => {
    const { container } = render(
      defineComponent({
        render() {
          return h("div", [
            h(Button, { "data-testid": "forwarded-btn", appearance: "primary" }, () => "Go"),
            h(Tree, { "aria-label": "Nodes" }, () =>
              h(TreeItem, { value: "n1" }, () => h(TreeItemLabel, null, () => "Node 1")),
            ),
            h(SwatchPicker, { "aria-label": "Swatches" }, () =>
              h(SwatchPickerGroup, null, () =>
                h(ColorSwatch, { value: "#0f6cbd", "aria-label": "Blue" }),
              ),
            ),
          ]);
        },
      }),
    );

    const btn = container.querySelector('[data-testid="forwarded-btn"]');
    expect(btn?.getAttribute("data-fluent")).toBe("button");
    expect(container.querySelector('[data-fluent="tree"]')).not.toBeNull();
    expect(container.querySelector('[data-fluent="swatch-picker"]')).not.toBeNull();
    expect(container.querySelector('[data-fluent="swatch-picker-swatch"]')).not.toBeNull();
  });
});
