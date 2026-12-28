import { describe, expect, it, afterEach } from "vitest";
import { createApp, defineComponent, h, nextTick } from "vue";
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

globalThis.__UI_SDK_STRICT__ = true;

let host: HTMLDivElement | undefined;
let app: ReturnType<typeof createApp> | undefined;

afterEach(() => {
  app?.unmount();
  app = undefined;
  host?.remove();
  host = undefined;
});

describe("@fluent-ui-sdk/vue/select", () => {
  it("renders Fluent data attributes and selects an option", async () => {
    host = document.createElement("div");
    document.body.appendChild(host);

    const App = defineComponent({
      setup() {
        return () =>
          h(Select, { defaultValue: "red" }, () => [
            h(SelectLabel, null, () => "Color"),
            h(SelectTrigger, { appearance: "filled-lighter", size: "large" }, () =>
              h(SelectValue, { placeholder: "Choose" }),
            ),
            h(SelectContent, null, () =>
              h(SelectList, null, () => [
                h(SelectItem, { value: "red", label: "Red" }, () =>
                  h(SelectItemText, null, () => "Red"),
                ),
                h(SelectItem, { value: "blue", label: "Blue" }, () =>
                  h(SelectItemText, null, () => "Blue"),
                ),
              ]),
            ),
          ]);
      },
    });

    app = createApp(App);
    app.mount(host);
    await nextTick();

    const trigger = host.querySelector('[data-fluent="select-trigger"]');
    expect(trigger?.getAttribute("data-appearance")).toBe("filled-lighter");
    expect(trigger?.getAttribute("data-size")).toBe("large");
    expect(trigger?.textContent).toContain("Red");

    const agent = createAgent();
    const res = await agent.act({ steps: [{ ref: "Color", action: "setValue", args: ["blue"] }] });
    expect(res.ok, res.error?.message).toBe(true);
    await nextTick();
    expect(trigger?.textContent).toContain("Blue");
  });
});
