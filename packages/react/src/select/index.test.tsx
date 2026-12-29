import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, fireEvent } from "@testing-library/react";
import { createAgent } from "@ui-sdk/core/agent";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";
import {
  Select,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectList,
  SelectItem,
  SelectItemText,
} from "./index.js";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react/select", () => {
  it("renders Fluent data attributes and selects an option via click", () => {
    const { container } = render(
      <Select defaultValue="red">
        <SelectLabel>Color</SelectLabel>
        <SelectTrigger appearance="filled-darker" size="large">
          <SelectValue placeholder="Choose a color" />
        </SelectTrigger>
        <SelectContent>
          <SelectList>
            <SelectItem value="red" label="Red">
              <SelectItemText>Red</SelectItemText>
            </SelectItem>
            <SelectItem value="blue" label="Blue">
              <SelectItemText>Blue</SelectItemText>
            </SelectItem>
          </SelectList>
        </SelectContent>
      </Select>,
    );

    const trigger = container.querySelector('[data-fluent="select-trigger"]');
    expect(trigger).not.toBeNull();
    expect(trigger?.getAttribute("data-appearance")).toBe("filled-darker");
    expect(trigger?.getAttribute("data-size")).toBe("large");
    expect(trigger?.textContent).toContain("Red");

    fireEvent.click(asInstance(trigger, HTMLElement));
    const blueItem =
      Array.from(document.querySelectorAll('[data-fluent="select-item"]')).find((el) =>
        el.textContent?.includes("Blue"),
      ) ?? null;
    expect(blueItem).not.toBeNull();
    fireEvent.click(asInstance(blueItem, HTMLElement));
    expect(trigger?.textContent).toContain("Blue");
  });

  it("supports agent interaction", async () => {
    const { container } = render(
      <Select>
        <SelectLabel>Priority</SelectLabel>
        <SelectTrigger>
          <SelectValue placeholder="Pick priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectList>
            <SelectItem value="low" label="Low">
              <SelectItemText>Low</SelectItemText>
            </SelectItem>
            <SelectItem value="high" label="High">
              <SelectItemText>High</SelectItemText>
            </SelectItem>
          </SelectList>
        </SelectContent>
      </Select>,
    );

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Priority", action: "setValue", args: ["high"] }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    const trigger = container.querySelector('[data-fluent="select-trigger"]');
    expect(trigger?.textContent).toContain("High");
  });
});
