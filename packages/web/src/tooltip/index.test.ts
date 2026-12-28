import { afterEach, describe, expect, it } from "vitest";
import {
  applyFluentTooltipArrow,
  applyFluentTooltipContent,
  applyFluentTooltipShortcut,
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

let container: HTMLDivElement | null = null;

afterEach(() => {
  container?.remove();
  container = null;
  document
    .querySelectorAll("ui-tooltip-content")
    .forEach((el) => el.remove());
});

function createMousePointerEnter(): PointerEvent {
  return new PointerEvent("pointerenter", {
    bubbles: true,
    pointerType: "mouse",
  });
}

describe("Web Components Tooltip", () => {
  it("opens on hover, applies Fluent attributes, and closes on Escape", async () => {
    container = document.createElement("div");
    container.innerHTML = `
      <ui-tooltip delay="0" shortcut="mod+s">
        <ui-tooltip-trigger><button type="button">Save</button></ui-tooltip-trigger>
        <ui-tooltip-content>
          <ui-tooltip-arrow></ui-tooltip-arrow>
          Save changes
          <ui-tooltip-shortcut></ui-tooltip-shortcut>
        </ui-tooltip-content>
      </ui-tooltip>
    `;
    document.body.appendChild(container);
    await Promise.resolve();

    const trigger = must(container.querySelector<HTMLButtonElement>("button"));
    const content = must(document.querySelector<HTMLElement>("ui-tooltip-content"));
    const arrow = must(content.querySelector<HTMLElement>("ui-tooltip-arrow"));
    const shortcut = must(content.querySelector<HTMLElement>("ui-tooltip-shortcut"));

    applyFluentTooltipContent(content, { appearance: "inverted" });
    applyFluentTooltipArrow(arrow);
    applyFluentTooltipShortcut(shortcut);

    expect(content.getAttribute("data-fluent")).toBe("tooltip-content");
    expect(content.getAttribute("data-appearance")).toBe("inverted");
    expect(arrow.getAttribute("data-fluent")).toBe("tooltip-arrow");
    expect(shortcut.getAttribute("data-fluent")).toBe("tooltip-shortcut");
    expect(content.hasAttribute("data-open")).toBe(false);

    trigger.dispatchEvent(createMousePointerEnter());
    expect(content.getAttribute("role")).toBe("tooltip");
    expect(content.hasAttribute("data-open")).toBe(true);

    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
    expect(content.hasAttribute("data-open")).toBe(false);
  });
});
