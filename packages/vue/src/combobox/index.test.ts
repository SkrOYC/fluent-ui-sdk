import { describe, expect, it, afterEach } from "vitest";
import { createApp, defineComponent, h, nextTick } from "vue";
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

let host: HTMLDivElement | undefined;
let app: ReturnType<typeof createApp> | undefined;

afterEach(() => {
  app?.unmount();
  app = undefined;
  host?.remove();
  host = undefined;
});

describe("@fluent-ui-sdk/vue/combobox", () => {
  it("renders Fluent data attributes and selects an option via agent", async () => {
    host = document.createElement("div");
    document.body.appendChild(host);

    const App = defineComponent({
      setup() {
        return () =>
          h(Combobox, { defaultValue: "apple" }, () => [
            h(ComboboxLabel, null, () => "Fruit"),
            h(ComboboxInput, {
              appearance: "filled-lighter",
              size: "large",
              placeholder: "Search",
            }),
            h(ComboboxTrigger, null, () => "v"),
            h(ComboboxContent, null, () =>
              h(ComboboxList, null, () => [
                h(ComboboxItem, { value: "apple", label: "Apple" }, () =>
                  h(ComboboxItemText, null, () => "Apple"),
                ),
                h(ComboboxItem, { value: "banana", label: "Banana" }, () =>
                  h(ComboboxItemText, null, () => "Banana"),
                ),
              ]),
            ),
          ]);
      },
    });

    app = createApp(App);
    app.mount(host);
    await nextTick();

    const input = asInstance(
      host.querySelector('[data-fluent="combobox-input"]'),
      HTMLInputElement,
    );
    expect(input.getAttribute("data-appearance")).toBe("filled-lighter");
    expect(input.getAttribute("data-size")).toBe("large");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Fruit", action: "setValue", args: ["banana"] }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    await nextTick();
    expect(input.value).toBe("Banana");
  });
});
