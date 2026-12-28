import { cleanup, fireEvent, render, screen } from "@testing-library/svelte";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import AccordionFixture from "../../test/accordion/AccordionFixture.svelte";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("Svelte Accordion", () => {
  it("expands and collapses items with bind:value, applies Fluent attributes, and supports agent press", async () => {
    render(AccordionFixture);

    const root = must(document.querySelector<HTMLElement>('[data-fluent="accordion"]'));
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-expand-icon-position")).toBe("end");

    const general = screen.getByRole("button", { name: "General" });
    const security = screen.getByRole("button", { name: "Security" });
    expect(general.getAttribute("aria-expanded")).toBe("true");
    expect(security.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByTestId("open-items").textContent).toBe("item-1");

    await fireEvent.click(security);
    expect(security.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByTestId("open-items").textContent).toBe("item-2");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "General", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    expect(general.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByTestId("open-items").textContent).toBe("item-1");
  });
});
