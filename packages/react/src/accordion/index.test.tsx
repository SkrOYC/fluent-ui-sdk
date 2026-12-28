import {
  Accordion as UpstreamAccordion,
  AccordionHeader as UpstreamAccordionHeader,
  AccordionItem as UpstreamAccordionItem,
  AccordionPanel as UpstreamAccordionPanel,
  FluentProvider,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./index.js";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("React Accordion", () => {
  it("matches upstream Fluent Accordion button/expanded semantics", () => {
    render(
      <FluentProvider theme={webLightTheme}>
        <UpstreamAccordion defaultOpenItems={["1"]}>
          <UpstreamAccordionItem value="1">
            <UpstreamAccordionHeader>Section 1</UpstreamAccordionHeader>
            <UpstreamAccordionPanel>Panel 1</UpstreamAccordionPanel>
          </UpstreamAccordionItem>
        </UpstreamAccordion>
      </FluentProvider>,
    );
    expect(
      screen.getByRole("button", { name: "Section 1" }).getAttribute("aria-expanded"),
    ).toBe("true");
  });

  it("expands and collapses items on click, applies Fluent attributes, and supports agent press", async () => {
    render(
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
      </Accordion>,
    );

    const root = must(document.querySelector<HTMLElement>('[data-fluent="accordion"]'));
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-expand-icon-position")).toBe("end");

    const general = screen.getByRole("button", { name: "General" });
    const security = screen.getByRole("button", { name: "Security" });
    expect(general.getAttribute("aria-expanded")).toBe("true");
    expect(security.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(security);
    expect(security.getAttribute("aria-expanded")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "General", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    expect(general.getAttribute("aria-expanded")).toBe("true");
  });
});
