import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createApp, h, nextTick } from "vue";
import { createAgent } from "../agent/index.js";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./index.js";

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

describe("@fluent-ui-sdk/vue Dialog", () => {
  it("opens via trigger, closes via close button and Escape, and supports agent press", async () => {
    const agent = createAgent();
    root = document.createElement("div");
    document.body.append(root);

    const app = createApp({
      render: () =>
        h(Dialog, { modalType: "modal" }, () => [
          h(DialogTrigger, null, () => "Open dialog"),
          h(DialogBackdrop),
          h(DialogContent, null, () => [
            h(DialogTitle, null, () => "Delete item"),
            h(DialogDescription, null, () => "This action cannot be undone."),
            h(DialogClose, null, () => "Close"),
          ]),
        ]),
    });
    app.mount(root);
    cleanupApp = () => app.unmount();
    await nextTick();

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Open dialog" }));
    await nextTick();

    const dialog = document.querySelector<HTMLElement>("[data-fluent='dialog-content']");
    expect(dialog?.getAttribute("role")).toBe("dialog");
    expect(dialog?.hasAttribute("data-open")).toBe(true);

    const title = screen.getByText("Delete item");
    const desc = screen.getByText("This action cannot be undone.");
    expect(title.dataset["fluent"]).toBe("dialog-title");
    expect(desc.dataset["fluent"]).toBe("dialog-description");
    expect(dialog?.getAttribute("aria-labelledby")).toBe(title.id);
    expect(dialog?.getAttribute("aria-describedby")).toBe(desc.id);

    await user.click(screen.getByRole("button", { name: "Close", hidden: true }));
    await nextTick();
    expect(document.querySelector("[data-fluent='dialog-content'][data-open]")).toBeNull();

    const openResult = await agent.act({
      steps: [{ ref: "Open dialog", action: "press" }],
    });
    await nextTick();
    expect(openResult.ok, openResult.error?.message).toBe(true);
    expect(document.querySelector("[data-fluent='dialog-content'][data-open]")).not.toBeNull();

    await user.keyboard("{Escape}");
    await nextTick();
    expect(document.querySelector("[data-fluent='dialog-content'][data-open]")).toBeNull();
  });
});
