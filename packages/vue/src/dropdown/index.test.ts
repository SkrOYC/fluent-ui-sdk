import { describe, expect, it, afterEach } from "vitest";
import { createApp, defineComponent, h, nextTick } from "vue";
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

globalThis.__UI_SDK_STRICT__ = true;

let host: HTMLDivElement | undefined;
let app: ReturnType<typeof createApp> | undefined;

afterEach(() => {
  app?.unmount();
  app = undefined;
  host?.remove();
  host = undefined;
});

describe("@fluent-ui-sdk/vue/dropdown", () => {
  it("renders Fluent data attributes and selects an option via agent", async () => {
    host = document.createElement("div");
    document.body.appendChild(host);

    const App = defineComponent({
      setup() {
        return () =>
          h(Dropdown, { defaultValue: "cat" }, () => [
            h(DropdownLabel, null, () => "Animal"),
            h(DropdownTrigger, { appearance: "filled-darker", size: "large" }, () =>
              h(DropdownValue, { placeholder: "Select" }),
            ),
            h(DropdownContent, null, () =>
              h(DropdownList, null, () => [
                h(DropdownOption, { value: "cat", label: "Cat" }, () =>
                  h(DropdownOptionText, null, () => "Cat"),
                ),
                h(DropdownOption, { value: "dog", label: "Dog" }, () =>
                  h(DropdownOptionText, null, () => "Dog"),
                ),
              ]),
            ),
          ]);
      },
    });

    app = createApp(App);
    app.mount(host);
    await nextTick();

    const trigger = host.querySelector('[data-fluent="dropdown-trigger"]');
    expect(trigger?.getAttribute("data-appearance")).toBe("filled-darker");
    expect(trigger?.getAttribute("data-size")).toBe("large");

    const agent = createAgent();
    const res = await agent.act({ steps: [{ ref: "Animal", action: "setValue", args: ["dog"] }] });
    expect(res.ok, res.error?.message).toBe(true);
    await nextTick();
    expect(trigger?.textContent).toContain("Dog");
  });
});
