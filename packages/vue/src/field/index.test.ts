import { within } from "@testing-library/dom";
import { afterEach, describe, expect, it } from "vitest";
import { createApp, h } from "vue";
import { createAgent } from "../agent/index.js";
import { Input } from "../input/index.js";
import { Field, FieldDescription, FieldError, FieldLabel } from "./index.js";
import { asInstance } from "../../test/dom.js";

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

describe("@fluent-ui-sdk/vue Field", () => {
  it("associates FieldLabel with Input, applies Fluent variants, and supports agent fill", async () => {
    const agent = createAgent();
    root = document.createElement("div");
    document.body.append(root);

    const app = createApp({
      render: () =>
        h(Field, { orientation: "horizontal", size: "small", validationState: "warning" }, () => [
          h(FieldLabel, () => "Work email"),
          h(Input),
          h(FieldDescription, () => "Company domain"),
          h(FieldError, () => "Invalid email"),
        ]),
    });
    app.mount(root);
    cleanupApp = () => app.unmount();

    const screen = within(root);
    const input = asInstance(screen.getByRole("textbox", { name: "Work email" }), HTMLInputElement);
    const fieldEl = asInstance(input.closest('[data-fluent="field"]'), HTMLElement);

    expect(fieldEl.dataset["orientation"]).toBe("horizontal");
    expect(fieldEl.dataset["size"]).toBe("small");
    expect(fieldEl.dataset["validationState"]).toBe("warning");

    const result = await agent.act({
      steps: [{ ref: "Work email", action: "setValue", args: ["ada@contoso.com"] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(input.value).toBe("ada@contoso.com");
  });
});
