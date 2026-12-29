import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, fireEvent } from "@testing-library/react";
import { createAgent } from "@ui-sdk/core/agent";
import {
  Combobox,
  ComboboxLabel,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxItemText,
} from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react/combobox", () => {
  it("renders Fluent data attributes and selects an option via click and agent", async () => {
    const { container } = render(
      <Combobox defaultValue="apple">
        <ComboboxLabel>Fruit</ComboboxLabel>
        <ComboboxInput appearance="filled-darker" size="large" placeholder="Search fruit" />
        <ComboboxTrigger>v</ComboboxTrigger>
        <ComboboxContent>
          <ComboboxList>
            <ComboboxItem value="apple" label="Apple">
              <ComboboxItemText>Apple</ComboboxItemText>
            </ComboboxItem>
            <ComboboxItem value="banana" label="Banana">
              <ComboboxItemText>Banana</ComboboxItemText>
            </ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>,
    );

    const input = asInstance(
      container.querySelector('[data-fluent="combobox-input"]'),
      HTMLInputElement,
    );
    expect(input).not.toBeNull();
    expect(input.getAttribute("data-appearance")).toBe("filled-darker");
    expect(input.getAttribute("data-size")).toBe("large");

    const trigger = asInstance(
      container.querySelector('[data-fluent="combobox-trigger"]'),
      HTMLElement,
    );
    fireEvent.click(trigger);
    const banana = Array.from(document.querySelectorAll('[data-fluent="combobox-item"]')).find(
      (el) => el.textContent?.includes("Banana"),
    );
    expect(banana).not.toBeUndefined();
    fireEvent.click(asInstance(banana, HTMLElement));
    expect(input.value).toBe("Banana");

    const agent = createAgent();
    const res = await agent.act({ steps: [{ ref: "Fruit", action: "setValue", args: ["apple"] }] });
    expect(res.ok, res.error?.message).toBe(true);
    expect(input.value).toBe("Apple");
  });
});
