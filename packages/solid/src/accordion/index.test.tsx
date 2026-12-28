import { createAgent } from "@ui-sdk/core/agent";
import { flush } from "solid-js";
import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./index.jsx";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let container: HTMLDivElement | null = null;
let dispose: (() => void) | null = null;

afterEach(() => {
  dispose?.();
  dispose = null;
  container?.remove();
  container = null;
});

describe("Solid Accordion", () => {
  it("expands and collapses items on click, applies Fluent attributes, and supports agent press", async () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    dispose = render(
      () => (
        <Accordion
          defaultValue={["item-1"]}
          collapsible
          size="large"
          expandIconPosition="end"
        >
          <AccordionItem value="item-1">
            <AccordionHeader>
              <AccordionTrigger>General</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>General settings content</AccordionPanel>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionHeader>
              <AccordionTrigger>Security</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Security settings content</AccordionPanel>
          </AccordionItem>
        </Accordion>
      ),
      container,
    );
    flush();

    const root = must(container.querySelector<HTMLElement>('[data-fluent="accordion"]'));
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-expand-icon-position")).toBe("end");

    const buttons = Array.from(container.querySelectorAll<HTMLButtonElement>("button"));
    expect(buttons[0]?.getAttribute("aria-expanded")).toBe("true");
    expect(buttons[1]?.getAttribute("aria-expanded")).toBe("false");

    buttons[1]?.click();
    flush();
    expect(buttons[1]?.getAttribute("aria-expanded")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "General", action: "press" }],
    });
    flush();
    expect(res.ok, res.error?.message).toBe(true);
    expect(buttons[0]?.getAttribute("aria-expanded")).toBe("true");
  });
});
