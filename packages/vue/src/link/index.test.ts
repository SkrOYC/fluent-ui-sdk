import userEvent from "@testing-library/user-event";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createApp, h } from "vue";
import { Link } from "./index.js";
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

describe("@fluent-ui-sdk/vue Link", () => {
  it("renders Fluent Link with variants, click activation, and agent press", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn<(...args: unknown[]) => void>();
    root = document.createElement("div");
    document.body.append(root);

    const app = createApp({
      render: () => h(Link, { appearance: "subtle", inline: true, onClick }, () => "Learn more"),
    });
    app.mount(root);
    cleanupApp = () => app.unmount();

    const linkEl = asInstance(root.querySelector('[data-fluent="link"]'), HTMLElement);
    expect(linkEl.dataset["appearance"]).toBe("subtle");
    expect(linkEl.dataset["inline"]).toBe("true");

    await user.click(linkEl);
    expect(onClick).toHaveBeenCalledTimes(1);

    const agent = createAgent();
    const result = await agent.act({
      steps: [{ ref: "Learn more", action: "press" }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(onClick).toHaveBeenCalledTimes(2);
  });
});
