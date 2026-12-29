import { describe, expect, it, afterEach } from "vitest";
import { flush } from "solid-js";
import { render } from "@solidjs/web";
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

let dispose: (() => void) | undefined;
let host: HTMLDivElement | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  host?.remove();
  host = undefined;
});

describe("@fluent-ui-sdk/solid/combobox", () => {
  it("renders Fluent data attributes and selects an option via agent", async () => {
    host = document.createElement("div");
    document.body.appendChild(host);
    dispose = render(
      () => (
        <Combobox defaultValue="apple">
          <ComboboxLabel>Fruit</ComboboxLabel>
          <ComboboxInput appearance="underline" size="small" placeholder="Search" />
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
        </Combobox>
      ),
      host,
    );
    flush();

    const input = asInstance(
      host.querySelector('[data-fluent="combobox-input"]'),
      HTMLInputElement,
    );
    expect(input.getAttribute("data-appearance")).toBe("underline");
    expect(input.getAttribute("data-size")).toBe("small");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Fruit", action: "setValue", args: ["banana"] }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    flush();
    expect(input.value).toBe("Banana");
  });
});
