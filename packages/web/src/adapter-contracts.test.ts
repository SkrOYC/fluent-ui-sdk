import { asInstance } from "@fluent-ui-sdk/test-utils/dom";
import { describe, expect, it } from "vitest";
import { applyFluentAvatar } from "./avatar/index.js";
import { applyFluentCheckbox } from "./checkbox/index.js";
import { applyFluentDrawer, applyFluentDrawerTrigger } from "./drawer/index.js";
import { applyFluentLink } from "./link/index.js";
import { applyFluentSwatchPicker } from "./swatch-picker/index.js";
import { applyFluentTree } from "./tree/index.js";

globalThis.__UI_SDK_STRICT__ = true;

describe("@fluent-ui-sdk/web Wave 4 adapter contracts", () => {
  it("applies Checkbox indeterminate idempotently (true then false)", async () => {
    await customElements.whenDefined("ui-checkbox");
    const container = document.createElement("div");
    container.innerHTML = `<ui-checkbox aria-label="Select all"></ui-checkbox>`;
    document.body.append(container);
    await Promise.resolve();

    const checkbox = asInstance(container.querySelector("ui-checkbox"), HTMLElement);
    applyFluentCheckbox(checkbox, { indeterminate: true });
    expect(checkbox.hasAttribute("data-indeterminate")).toBe(true);
    expect(checkbox.getAttribute("aria-checked")).toBe("mixed");

    applyFluentCheckbox(checkbox, { indeterminate: false });
    expect(checkbox.hasAttribute("data-indeterminate")).toBe(false);
    expect(checkbox.getAttribute("aria-checked")).not.toBe("mixed");
  });

  it("preserves external aria-label mutations on Avatar via WeakMap tracking", async () => {
    await customElements.whenDefined("ui-avatar");
    const container = document.createElement("div");
    container.innerHTML = `<ui-avatar><ui-avatar-fallback>AL</ui-avatar-fallback></ui-avatar>`;
    document.body.append(container);
    await Promise.resolve();

    const avatar = asInstance(container.querySelector("ui-avatar"), HTMLElement);
    applyFluentAvatar(avatar, { name: "Ada Lovelace" });
    expect(avatar.getAttribute("aria-label")).toBe("Ada Lovelace");

    avatar.setAttribute("aria-label", "Custom External Label");
    applyFluentAvatar(avatar, { size: 40 });
    expect(avatar.getAttribute("aria-label")).toBe("Custom External Label");
  });

  it("dynamically tags newly appended Tree and SwatchPicker sub-parts and handles Link + inline Drawer", async () => {
    const container = document.createElement("div");
    container.innerHTML = `
      <a id="fluent-a">Docs</a>
      <ui-drawer>
        <ui-drawer-trigger><button type="button">Open</button></ui-drawer-trigger>
        <ui-drawer-content></ui-drawer-content>
      </ui-drawer>
      <ui-tree></ui-tree>
      <ui-color-picker></ui-color-picker>
    `;
    document.body.append(container);
    await Promise.resolve();

    const link = asInstance(container.querySelector("#fluent-a"), HTMLAnchorElement);
    applyFluentLink(link, {
      href: "https://example.invalid/web",
      disabled: true,
      target: "_blank",
      rel: "noopener",
    });
    expect(link.hasAttribute("href")).toBe(false);
    expect(link.getAttribute("role")).toBe("link");
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(link.getAttribute("target")).toBe("_blank");

    const drawer = asInstance(container.querySelector("ui-drawer"), HTMLElement);
    const trigger = asInstance(container.querySelector("ui-drawer-trigger"), HTMLElement);
    applyFluentDrawer(drawer, { type: "inline", position: "end" });
    applyFluentDrawerTrigger(trigger);
    expect(drawer.getAttribute("data-type")).toBe("inline");
    expect(drawer.getAttribute("modal")).toBe("false");
    expect(trigger.getAttribute("data-fluent")).toBe("drawer-trigger");

    const tree = asInstance(container.querySelector("ui-tree"), HTMLElement);
    const stopTree = applyFluentTree(tree);
    expect(tree.getAttribute("data-fluent")).toBe("tree");
    const dynamicItem = document.createElement("ui-tree-item");
    tree.append(dynamicItem);
    await Promise.resolve();
    expect(dynamicItem.getAttribute("data-fluent")).toBe("tree-item");
    stopTree();

    const picker = asInstance(container.querySelector("ui-color-picker"), HTMLElement);
    const stopPicker = applyFluentSwatchPicker(picker);
    expect(picker.getAttribute("data-fluent")).toBe("swatch-picker");
    const dynamicSwatch = document.createElement("ui-color-picker-swatch-item");
    dynamicSwatch.setAttribute("value", "#0f6cbd");
    picker.append(dynamicSwatch);
    await Promise.resolve();
    expect(dynamicSwatch.getAttribute("data-fluent")).toBe("swatch-picker-swatch");
    stopPicker();
  });
});
