import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import {
  applyFluentDrawer,
  applyFluentDrawerBackdrop,
  applyFluentDrawerClose,
  applyFluentDrawerContent,
  applyFluentDrawerDescription,
  applyFluentDrawerTitle,
} from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

let container: HTMLDivElement | undefined;

afterEach(() => {
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/web Drawer", () => {
  it("registers ui-drawer elements with Fluent styling, opens/closes, and supports agent press", async () => {
    const agent = createAgent();
    expect(customElements.get("ui-drawer")).toBeDefined();
    expect(customElements.get("ui-drawer-content")).toBeDefined();

    container = document.createElement("div");
    container.innerHTML = `
      <ui-drawer side="end">
        <ui-drawer-trigger><button type="button">Open drawer</button></ui-drawer-trigger>
        <ui-drawer-backdrop></ui-drawer-backdrop>
        <ui-drawer-content>
          <ui-drawer-title><h2>Details</h2></ui-drawer-title>
          <ui-drawer-description><p>Inspect item properties.</p></ui-drawer-description>
          <ui-drawer-close><button type="button">Close</button></ui-drawer-close>
        </ui-drawer-content>
      </ui-drawer>
    `;
    document.body.append(container);
    await Promise.resolve();

    const root = asInstance(container.querySelector("ui-drawer"), HTMLElement);
    const backdrop = asInstance(container.querySelector("ui-drawer-backdrop"), HTMLElement);
    const content = asInstance(container.querySelector("ui-drawer-content"), HTMLElement);
    const title = asInstance(container.querySelector("ui-drawer-title"), HTMLElement);
    const desc = asInstance(container.querySelector("ui-drawer-description"), HTMLElement);
    const close = asInstance(container.querySelector("ui-drawer-close"), HTMLElement);

    applyFluentDrawer(root, { type: "overlay", position: "end" });
    applyFluentDrawerBackdrop(backdrop);
    applyFluentDrawerContent(content, { size: "medium", separator: true });
    applyFluentDrawerTitle(title);
    applyFluentDrawerDescription(desc);
    applyFluentDrawerClose(close);

    expect(content.dataset["fluent"]).toBe("drawer-content");
    expect(content.dataset["size"]).toBe("medium");
    expect(content.dataset["separator"]).toBe("true");

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Open drawer" }));
    await Promise.resolve();

    expect(content.getAttribute("role")).toBe("dialog");
    expect(content.hasAttribute("data-open")).toBe(true);

    await user.click(screen.getByRole("button", { name: "Close", hidden: true }));
    await Promise.resolve();
    expect(content.hasAttribute("data-open")).toBe(false);

    const openResult = await agent.act({
      steps: [{ ref: "Open drawer", action: "press" }],
    });
    await Promise.resolve();
    expect(openResult.ok, openResult.error?.message).toBe(true);
    expect(content.hasAttribute("data-open")).toBe(true);
  });
});
