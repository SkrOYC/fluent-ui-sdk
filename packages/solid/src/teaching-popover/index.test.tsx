import { createAgent } from "@ui-sdk/core/agent";
import { flush } from "solid-js";
import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
import {
  TeachingPopover,
  TeachingPopoverArrow,
  TeachingPopoverBody,
  TeachingPopoverClose,
  TeachingPopoverFooter,
  TeachingPopoverHeader,
  TeachingPopoverSurface,
  TeachingPopoverTitle,
  TeachingPopoverTrigger,
} from "./index.jsx";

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
let dispose: (() => void) | null = null;

afterEach(() => {
  dispose?.();
  dispose = null;
  container?.remove();
  container = null;
});

function mountTeachingPopover(appearance: "default" | "brand" = "brand") {
  container = document.createElement("div");
  document.body.appendChild(container);
  dispose = render(
    () => (
      <TeachingPopover>
        <TeachingPopoverTrigger>Learn more</TeachingPopoverTrigger>
        <TeachingPopoverSurface appearance={appearance} size="large">
          <TeachingPopoverArrow />
          <TeachingPopoverHeader>Tip 1 of 3</TeachingPopoverHeader>
          <TeachingPopoverTitle>New keyboard shortcuts</TeachingPopoverTitle>
          <TeachingPopoverBody>
            Press Ctrl+K anywhere to jump to commands.
          </TeachingPopoverBody>
          <TeachingPopoverFooter layout="vertical">
            <TeachingPopoverClose>Got it</TeachingPopoverClose>
          </TeachingPopoverFooter>
        </TeachingPopoverSurface>
      </TeachingPopover>
    ),
    container,
  );
  flush();
}

describe("Solid TeachingPopover", () => {
  it("opens, applies Fluent attributes & structure, and closes", () => {
    mountTeachingPopover("brand");

    const trigger = must(must(container).querySelector<HTMLButtonElement>("button"));
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    trigger.click();
    flush();

    const surface = document.querySelector<HTMLElement>(
      '[data-fluent="teaching-popover-surface"]',
    );
    expect(surface).not.toBeNull();
    expect(surface?.getAttribute("data-appearance")).toBe("brand");
    expect(surface?.getAttribute("data-size")).toBe("large");
    expect(
      surface?.querySelector('[data-fluent="teaching-popover-header"]'),
    ).not.toBeNull();
    expect(
      surface
        ?.querySelector('[data-fluent="teaching-popover-footer"]')
        ?.getAttribute("data-layout"),
    ).toBe("vertical");
    expect(
      surface?.querySelector('[data-fluent="teaching-popover-arrow"]'),
    ).not.toBeNull();

    const closeBtn = must(must(surface).querySelector<HTMLButtonElement>(
      '[data-fluent="teaching-popover-close"]',
    ));
    closeBtn.click();
    flush();
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("opens via @ui-sdk/core/agent", async () => {
    mountTeachingPopover("default");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Learn more", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    flush();

    const surface = document.querySelector<HTMLElement>(
      '[data-fluent="teaching-popover-surface"]',
    );
    expect(surface).not.toBeNull();
    expect(surface?.getAttribute("data-appearance")).toBe("default");
  });
});
