import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import {
  applyFluentTeachingPopoverArrow,
  applyFluentTeachingPopoverBody,
  applyFluentTeachingPopoverClose,
  applyFluentTeachingPopoverFooter,
  applyFluentTeachingPopoverHeader,
  applyFluentTeachingPopoverSurface,
  applyFluentTeachingPopoverTitle,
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

describe("Web TeachingPopover", () => {
  it("applies Fluent attributes, opens, closes, and supports agent press", async () => {
    container = document.createElement("div");
    container.innerHTML = `
      <ui-popover>
        <ui-popover-trigger><button type="button">Learn more</button></ui-popover-trigger>
        <ui-popover-content>
          <ui-popover-arrow></ui-popover-arrow>
          <div class="header">Tip 1 of 3</div>
          <ui-popover-title><h2>New keyboard shortcuts</h2></ui-popover-title>
          <ui-popover-description><p>Press Ctrl+K anywhere to jump to commands.</p></ui-popover-description>
          <div class="footer">
            <ui-popover-close><button type="button">Got it</button></ui-popover-close>
          </div>
        </ui-popover-content>
      </ui-popover>
    `;
    document.body.appendChild(container);

    const surface = must(container.querySelector<HTMLElement>("ui-popover-content"));
    const arrow = must(container.querySelector<HTMLElement>("ui-popover-arrow"));
    const header = must(container.querySelector<HTMLElement>(".header"));
    const title = must(container.querySelector<HTMLElement>("ui-popover-title"));
    const body = must(container.querySelector<HTMLElement>(
      "ui-popover-description",
    ));
    const footer = must(container.querySelector<HTMLElement>(".footer"));
    const closeEl = must(container.querySelector<HTMLElement>("ui-popover-close"));

    applyFluentTeachingPopoverSurface(surface, {
      appearance: "brand",
      size: "large",
    });
    applyFluentTeachingPopoverArrow(arrow);
    applyFluentTeachingPopoverHeader(header);
    applyFluentTeachingPopoverTitle(title);
    applyFluentTeachingPopoverBody(body);
    applyFluentTeachingPopoverFooter(footer, { layout: "vertical" });
    applyFluentTeachingPopoverClose(closeEl);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Learn more", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);

    expect(surface.getAttribute("data-fluent")).toBe(
      "teaching-popover-surface",
    );
    expect(surface.getAttribute("data-appearance")).toBe("brand");
    expect(surface.getAttribute("data-size")).toBe("large");
    expect(surface.hasAttribute("data-open")).toBe(true);
    expect(header.getAttribute("data-fluent")).toBe("teaching-popover-header");
    expect(footer.getAttribute("data-layout")).toBe("vertical");
    expect(arrow.getAttribute("data-fluent")).toBe("teaching-popover-arrow");

    const closeBtn = must(closeEl.querySelector<HTMLButtonElement>("button"));
    closeBtn.click();
    expect(surface.hasAttribute("data-open")).toBe(false);
  });
});
