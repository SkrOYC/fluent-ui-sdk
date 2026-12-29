import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, fireEvent } from "@testing-library/react";
import { createAgent } from "@ui-sdk/core/agent";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";
import {
  Dropdown,
  DropdownLabel,
  DropdownTrigger,
  DropdownValue,
  DropdownContent,
  DropdownList,
  DropdownOption,
  DropdownOptionText,
} from "./index.js";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react/dropdown", () => {
  it("renders Fluent data attributes and selects an option via click and agent", async () => {
    const { container } = render(
      <Dropdown defaultValue="cat">
        <DropdownLabel>Animal</DropdownLabel>
        <DropdownTrigger appearance="filled-lighter" size="large">
          <DropdownValue placeholder="Select an animal" />
        </DropdownTrigger>
        <DropdownContent>
          <DropdownList>
            <DropdownOption value="cat" label="Cat">
              <DropdownOptionText>Cat</DropdownOptionText>
            </DropdownOption>
            <DropdownOption value="dog" label="Dog">
              <DropdownOptionText>Dog</DropdownOptionText>
            </DropdownOption>
          </DropdownList>
        </DropdownContent>
      </Dropdown>,
    );

    const trigger = container.querySelector('[data-fluent="dropdown-trigger"]');
    expect(trigger?.getAttribute("data-appearance")).toBe("filled-lighter");
    expect(trigger?.getAttribute("data-size")).toBe("large");

    fireEvent.click(asInstance(trigger, HTMLElement));
    const dogOption = Array.from(document.querySelectorAll('[data-fluent="dropdown-option"]')).find(
      (el) => el.textContent?.includes("Dog"),
    );
    expect(dogOption).not.toBeUndefined();
    fireEvent.click(asInstance(dogOption, HTMLElement));
    expect(trigger?.textContent).toContain("Dog");

    const agent = createAgent();
    const res = await agent.act({ steps: [{ ref: "Animal", action: "setValue", args: ["cat"] }] });
    expect(res.ok, res.error?.message).toBe(true);
    expect(trigger?.textContent).toContain("Cat");
  });
});
