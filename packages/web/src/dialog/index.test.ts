import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import {
  applyFluentDialog,
  applyFluentDialogBackdrop,
  applyFluentDialogClose,
  applyFluentDialogContent,
  applyFluentDialogDescription,
  applyFluentDialogTitle,
} from "./index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

let container: HTMLDivElement | undefined;

afterEach(() => {
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/web Dialog", () => {
  it("registers ui-dialog elements with Fluent styling, opens/closes, and supports agent press", async () => {
    const agent = createAgent();
    expect(customElements.get("ui-dialog")).toBeDefined();
    expect(customElements.get("ui-dialog-content")).toBeDefined();

    container = document.createElement("div");
    container.innerHTML = `
      <ui-dialog>
        <ui-dialog-trigger><button type="button">Open dialog</button></ui-dialog-trigger>
        <ui-dialog-backdrop></ui-dialog-backdrop>
        <ui-dialog-content>
          <ui-dialog-title><h2>Delete item</h2></ui-dialog-title>
          <ui-dialog-description><p>This action cannot be undone.</p></ui-dialog-description>
          <ui-dialog-close><button type="button">Close</button></ui-dialog-close>
        </ui-dialog-content>
      </ui-dialog>
    `;
    document.body.append(container);
    await Promise.resolve();

    const root = container.querySelector("ui-dialog") as HTMLElement;
    const backdrop = container.querySelector("ui-dialog-backdrop") as HTMLElement;
    const content = container.querySelector("ui-dialog-content") as HTMLElement;
    const title = container.querySelector("ui-dialog-title") as HTMLElement;
    const desc = container.querySelector("ui-dialog-description") as HTMLElement;
    const close = container.querySelector("ui-dialog-close") as HTMLElement;

    applyFluentDialog(root, { modalType: "modal" });
    applyFluentDialogBackdrop(backdrop);
    applyFluentDialogContent(content);
    applyFluentDialogTitle(title);
    applyFluentDialogDescription(desc);
    applyFluentDialogClose(close);

    expect(content.dataset.fluent).toBe("dialog-content");
    expect(title.dataset.fluent).toBe("dialog-title");
    expect(desc.dataset.fluent).toBe("dialog-description");

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Open dialog" }));
    await Promise.resolve();

    expect(content.getAttribute("role")).toBe("dialog");
    expect(content.hasAttribute("data-open")).toBe(true);
    expect(content.getAttribute("aria-labelledby")).toBe(title.id);
    expect(content.getAttribute("aria-describedby")).toBe(desc.id);

    await user.click(screen.getByRole("button", { name: "Close", hidden: true }));
    await Promise.resolve();
    expect(content.hasAttribute("data-open")).toBe(false);

    const openResult = await agent.act({
      steps: [{ ref: "Open dialog", action: "press" }],
    });
    await Promise.resolve();
    expect(openResult.ok, openResult.error?.message).toBe(true);
    expect(content.hasAttribute("data-open")).toBe(true);
  });
});
