import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../../dist/accordion/index.js";
import { asInstance, asInstances } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("Angular Accordion", () => {
  it("expands and collapses items on click, applies Fluent attributes, and supports agent press", async () => {
    @Component({
      standalone: true,
      imports: [Accordion, AccordionItem, AccordionHeader, AccordionTrigger, AccordionPanel],
      template: `
        <div
          fluentAccordion
          [defaultValue]="['item-1']"
          [collapsible]="true"
          size="large"
          expandIconPosition="end"
        >
          <div fluentAccordionItem value="item-1">
            <h3 fluentAccordionHeader>
              <button type="button" fluentAccordionTrigger>General</button>
            </h3>
            <div fluentAccordionPanel>General settings content</div>
          </div>
          <div fluentAccordionItem value="item-2">
            <h3 fluentAccordionHeader>
              <button type="button" fluentAccordionTrigger>Security</button>
            </h3>
            <div fluentAccordionPanel>Security settings content</div>
          </div>
        </div>
      `,
    })
    class TestHost {}

    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();

    const root = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="accordion"]'),
      HTMLElement,
    );
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-expand-icon-position")).toBe("end");

    const buttons = asInstances(
      fixture.nativeElement.querySelectorAll("button"),
      HTMLButtonElement,
    );
    expect(buttons[0]?.getAttribute("aria-expanded")).toBe("true");
    expect(buttons[1]?.getAttribute("aria-expanded")).toBe("false");

    buttons[1]?.click();
    fixture.detectChanges();
    expect(buttons[1]?.getAttribute("aria-expanded")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "General", action: "press" }],
    });
    fixture.detectChanges();
    expect(res.ok, res.error?.message).toBe(true);
    expect(buttons[0]?.getAttribute("aria-expanded")).toBe("true");
  });
});
