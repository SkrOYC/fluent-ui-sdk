import { describe, expect, it, afterEach } from "vitest";
import { flush } from "solid-js";
import { render } from "@solidjs/web";
import { createAgent } from "@ui-sdk/core/agent";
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

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let dispose: (() => void) | undefined;
let host: HTMLDivElement | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  host?.remove();
  host = undefined;
});

describe("@fluent-ui-sdk/solid/select", () => {
  it("renders Fluent data attributes and selects an option", async () => {
    host = document.createElement("div");
    document.body.appendChild(host);
    dispose = render(
      () => (
        <Select defaultValue="red">
          <SelectLabel>Color</SelectLabel>
          <SelectTrigger appearance="underline" size="small">
            <SelectValue placeholder="Choose" />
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
        </Select>
      ),
      host,
    );
    flush();

    const trigger = host.querySelector('[data-fluent="select-trigger"]');
    expect(trigger?.getAttribute("data-appearance")).toBe("underline");
    expect(trigger?.getAttribute("data-size")).toBe("small");
    expect(trigger?.textContent).toContain("Red");

    const agent = createAgent();
    const res = await agent.act({ steps: [{ ref: "Color", action: "setValue", args: ["blue"] }] });
    expect(res.ok, res.error?.message).toBe(true);
    flush();
    expect(trigger?.textContent).toContain("Blue");
  });
});
