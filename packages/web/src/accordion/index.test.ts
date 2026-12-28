import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import {
  applyFluentAccordion,
  applyFluentAccordionHeader,
  applyFluentAccordionItem,
  applyFluentAccordionPanel,
  applyFluentAccordionTrigger,
} from "./index.js";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let container: HTMLDivElement | null = null;

afterEach(() => {
  container?.remove();
  container = null;
});

describe("Web Components Accordion", () => {
  it("expands and collapses items on click, applies Fluent attributes, and supports agent press", async () => {
    container = document.createElement("div");
    container.innerHTML = `
      <ui-accordion default-value="item-1" collapsible>
        <ui-accordion-item value="item-1">
          <ui-accordion-header>
            <ui-accordion-trigger><button type="button">General</button></ui-accordion-trigger>
          </ui-accordion-header>
          <ui-accordion-panel>General settings content</ui-accordion-panel>
        </ui-accordion-item>
        <ui-accordion-item value="item-2">
          <ui-accordion-header>
            <ui-accordion-trigger><button type="button">Security</button></ui-accordion-trigger>
          </ui-accordion-header>
          <ui-accordion-panel>Security settings content</ui-accordion-panel>
        </ui-accordion-item>
      </ui-accordion>
    `;
    document.body.appendChild(container);
    await Promise.resolve();

    const root = must(container.querySelector<HTMLElement>("ui-accordion"));
    applyFluentAccordion(root, { size: "large", expandIconPosition: "end" });
    for (const el of container.querySelectorAll<HTMLElement>("ui-accordion-item")) {
      applyFluentAccordionItem(el);
    }
    for (const el of container.querySelectorAll<HTMLElement>("ui-accordion-header")) {
      applyFluentAccordionHeader(el);
    }
    const buttons = Array.from(
      container.querySelectorAll<HTMLButtonElement>("ui-accordion-trigger button"),
    );
    for (const b of buttons) applyFluentAccordionTrigger(b);
    for (const el of container.querySelectorAll<HTMLElement>("ui-accordion-panel")) {
      applyFluentAccordionPanel(el);
    }

    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-expand-icon-position")).toBe("end");
    expect(buttons[0]?.getAttribute("aria-expanded")).toBe("true");
    expect(buttons[1]?.getAttribute("aria-expanded")).toBe("false");

    buttons[1]?.click();
    await Promise.resolve();
    expect(buttons[1]?.getAttribute("aria-expanded")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "General", action: "press" }],
    });
    await Promise.resolve();
    expect(res.ok, res.error?.message).toBe(true);
    expect(buttons[0]?.getAttribute("aria-expanded")).toBe("true");
  });
});
