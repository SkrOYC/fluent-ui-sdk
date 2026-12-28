import { describe, expect, it, afterEach } from "vitest";
import { flush } from "solid-js";
import { render } from "@solidjs/web";
import { createAgent } from "@ui-sdk/core/agent";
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

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let dispose: (() => void) | undefined;
let host: HTMLDivElement | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  host?.remove();
  host = undefined;
});

describe("@fluent-ui-sdk/solid/dropdown", () => {
  it("renders Fluent data attributes and selects an option via agent", async () => {
    host = document.createElement("div");
    document.body.appendChild(host);
    dispose = render(
      () => (
        <Dropdown defaultValue="cat">
          <DropdownLabel>Animal</DropdownLabel>
          <DropdownTrigger appearance="underline" size="small">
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
        </Dropdown>
      ),
      host,
    );
    flush();

    const trigger = host.querySelector('[data-fluent="dropdown-trigger"]');
    expect(trigger?.getAttribute("data-appearance")).toBe("underline");
    expect(trigger?.getAttribute("data-size")).toBe("small");

    const agent = createAgent();
    const res = await agent.act({ steps: [{ ref: "Animal", action: "setValue", args: ["dog"] }] });
    expect(res.ok, res.error?.message).toBe(true);
    flush();
    expect(trigger?.textContent).toContain("Dog");
  });
});
