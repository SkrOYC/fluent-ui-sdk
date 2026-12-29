import { describe, it, expect, afterEach } from "vitest";
import { createApp, h } from "vue";
import { within } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { createAgent } from "../agent/index.js";
import { Textarea } from "./index.js";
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

describe("@fluent-ui-sdk/vue Textarea", () => {
  it("renders Fluent variants, handles typing, and responds to agent setValue", async () => {
    const agent = createAgent();
    root = document.createElement("div");
    document.body.append(root);

    const app = createApp({
      render: () =>
        h(Textarea, {
          appearance: "filled-lighter-shadow",
          size: "small",
          resize: "both",
          "aria-label": "Feedback",
        }),
    });
    app.mount(root);
    cleanupApp = () => app.unmount();

    const screen = within(root);
    const ta = asInstance(screen.getByRole("textbox", { name: "Feedback" }), HTMLTextAreaElement);
    expect(ta.dataset["fluent"]).toBe("textarea");
    expect(ta.dataset["appearance"]).toBe("filled-lighter-shadow");
    expect(ta.dataset["size"]).toBe("small");
    expect(ta.dataset["resize"]).toBe("both");

    const user = userEvent.setup();
    await user.type(ta, "Great work");
    expect(ta.value).toBe("Great work");

    const result = await agent.act({
      steps: [{ ref: "Feedback", action: "setValue", args: ["Reviewed"] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(ta.value).toBe("Reviewed");
  });
});
