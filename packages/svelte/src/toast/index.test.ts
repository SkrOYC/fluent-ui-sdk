import { createAgent } from "@ui-sdk/core/agent";
import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it } from "vitest";
import ToastFixture from "../../test/toast/ToastFixture.svelte";
import { createToaster } from "./index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let target: HTMLDivElement | null = null;
let instance: Record<string, unknown> | null = null;

afterEach(() => {
  if (instance) {
    unmount(instance);
    instance = null;
  }
  target?.remove();
  target = null;
});

describe("Svelte Toast", () => {
  it("renders toasts from toaster, applies Fluent attributes, and supports agent press", async () => {
    target = document.createElement("div");
    document.body.appendChild(target);
    const toaster = createToaster();
    let undone = false;

    instance = mount(ToastFixture, {
      target,
      props: {
        toaster,
        onUndo: () => {
          undone = true;
        },
      },
    });
    flushSync();

    toaster.success("File saved", {
      description: "All changes synced.",
      duration: Infinity,
    });
    flushSync();

    const toastEl = document.querySelector<HTMLElement>('[data-fluent="toast"]');
    expect(toastEl?.getAttribute("data-appearance")).toBe("inverted");
    expect(toastEl?.getAttribute("data-intent")).toBe("success");
    expect(document.body.textContent).toContain("File saved");

    const agent = createAgent();
    const actionRes = await agent.act({
      steps: [{ ref: "Undo", action: "press" }],
    });
    flushSync();
    expect(actionRes.ok, actionRes.error?.message).toBe(true);
    expect(undone).toBe(true);

    const dismissRes = await agent.act({
      steps: [{ ref: "Dismiss", action: "press" }],
    });
    flushSync();
    expect(dismissRes.ok, dismissRes.error?.message).toBe(true);
    expect(document.querySelector('[data-fluent="toast"]')).toBeNull();
  });
});
