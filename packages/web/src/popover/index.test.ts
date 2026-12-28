import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import {
  applyFluentPopoverArrow,
  applyFluentPopoverClose,
  applyFluentPopoverContent,
  applyFluentPopoverDescription,
  applyFluentPopoverTitle,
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
});

describe("Web Components Popover", () => {
  it("opens, applies Fluent attributes, and closes via custom elements", async () => {
    container = document.createElement("div");
    container.innerHTML = `
      <ui-popover>
        <ui-popover-trigger><button type="button">Open popover</button></ui-popover-trigger>
        <ui-popover-content>
          <ui-popover-arrow></ui-popover-arrow>
          <ui-popover-title><h2>Quick info</h2></ui-popover-title>
          <ui-popover-description><p>Details about this setting.</p></ui-popover-description>
          <ui-popover-close><button type="button">Close</button></ui-popover-close>
        </ui-popover-content>
      </ui-popover>
    `;
    document.body.appendChild(container);

    const content = must(container.querySelector<HTMLElement>("ui-popover-content"));
    const arrow = must(container.querySelector<HTMLElement>("ui-popover-arrow"));
    const title = must(container.querySelector<HTMLElement>("ui-popover-title"));
    const description = must(container.querySelector<HTMLElement>(
      "ui-popover-description",
    ));
    const closeEl = must(container.querySelector<HTMLElement>("ui-popover-close"));

    applyFluentPopoverContent(content, { appearance: "brand", size: "large" });
    applyFluentPopoverArrow(arrow);
    applyFluentPopoverTitle(title);
    applyFluentPopoverDescription(description);
    applyFluentPopoverClose(closeEl);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Open popover", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);

    expect(content.getAttribute("data-fluent")).toBe("popover-content");
    expect(content.getAttribute("data-appearance")).toBe("brand");
    expect(content.getAttribute("data-size")).toBe("large");
    expect(content.hasAttribute("data-open")).toBe(true);
    expect(arrow.getAttribute("data-fluent")).toBe("popover-arrow");

    const closeBtn = must(closeEl.querySelector<HTMLButtonElement>("button"));
    closeBtn.click();
    expect(content.hasAttribute("data-open")).toBe(false);
  });
});
