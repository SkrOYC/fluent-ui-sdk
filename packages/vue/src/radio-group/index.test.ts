import { within } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createApp, h } from "vue";
import { createAgent } from "../agent/index.js";
import { Radio, RadioGroup, RadioIndicator } from "./index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

let root: HTMLDivElement | undefined;
let cleanupApp: (() => void) | undefined;

afterEach(() => {
  cleanupApp?.();
  cleanupApp = undefined;
  root?.remove();
  root = undefined;
});

describe("@fluent-ui-sdk/vue RadioGroup", () => {
  it("renders Fluent variants, handles click selection, and responds to agent select", async () => {
    const agent = createAgent();
    root = document.createElement("div");
    document.body.append(root);

    const app = createApp({
      render: () =>
        h(
          RadioGroup,
          { "aria-label": "Theme", layout: "horizontal", defaultValue: "light" },
          () => [
            h(Radio, { value: "light", "aria-label": "Light" }, () => h(RadioIndicator)),
            h(Radio, { value: "dark", "aria-label": "Dark" }, () => h(RadioIndicator)),
          ],
        ),
    });
    app.mount(root);
    cleanupApp = () => app.unmount();

    const screen = within(root);
    const group = screen.getByRole("radiogroup", { name: "Theme" });
    const light = screen.getByRole("radio", { name: "Light" });
    const dark = screen.getByRole("radio", { name: "Dark" });

    expect(group.dataset["fluent"]).toBe("radio-group");
    expect(group.dataset["layout"]).toBe("horizontal");
    expect(light.getAttribute("aria-checked")).toBe("true");

    const user = userEvent.setup();
    await user.click(dark);
    expect(dark.getAttribute("aria-checked")).toBe("true");

    const result = await agent.act({
      steps: [{ ref: "Theme", action: "setValue", args: ["light"] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(light.getAttribute("aria-checked")).toBe("true");
  });
});
