import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import {
  applyFluentToast,
  applyFluentToastAction,
  applyFluentToastClose,
  applyFluentToastDescription,
  applyFluentToastRegion,
  applyFluentToastTitle,
  createToaster,
} from "./index.js";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let container: HTMLDivElement | null = null;

afterEach(() => {
  container?.remove();
  container = null;
});

describe("Web Components Toast", () => {
  it("renders toasts from toaster, applies Fluent attributes, and supports agent press", async () => {
    container = document.createElement("div");
    const toaster = createToaster();
    let undone = false;

    const region = document.createElement("ui-toast-region") as HTMLElement & {
      toaster: typeof toaster;
    };
    region.toaster = toaster;
    region.setAttribute("side", "bottom");
    region.setAttribute("align", "end");
    region.setAttribute("aria-label", "Notifications");
    applyFluentToastRegion(region);
    container.appendChild(region);
    document.body.appendChild(container);
    await Promise.resolve();

    toaster.success("File saved", {
      description: "All changes synced.",
      duration: Infinity,
      action: {
        label: "Undo",
        onAction: () => {
          undone = true;
        },
      },
      cancel: {
        label: "Dismiss",
      },
    });
    await Promise.resolve();

    const toastEl = must(region.querySelector<HTMLElement>("ui-toast"));
    expect(toastEl).toBeTruthy();
    applyFluentToast(toastEl, { appearance: "inverted", intent: "success" });
    const titleEl = toastEl.querySelector<HTMLElement>("ui-toast-title");
    const descEl = toastEl.querySelector<HTMLElement>("ui-toast-description");
    const actionBtn = toastEl.querySelector<HTMLButtonElement>("ui-toast-action button");
    const closeBtn = toastEl.querySelector<HTMLButtonElement>("ui-toast-close button");
    if (titleEl) applyFluentToastTitle(titleEl);
    if (descEl) applyFluentToastDescription(descEl);
    if (actionBtn) applyFluentToastAction(actionBtn);
    if (closeBtn) applyFluentToastClose(closeBtn);

    expect(toastEl.getAttribute("data-appearance")).toBe("inverted");
    expect(toastEl.getAttribute("data-intent")).toBe("success");
    expect(region.textContent).toContain("File saved");

    const agent = createAgent();
    const actionRes = await agent.act({
      steps: [{ ref: "Undo", action: "press" }],
    });
    await Promise.resolve();
    expect(actionRes.ok, actionRes.error?.message).toBe(true);
    expect(undone).toBe(true);
    expect(region.querySelector("ui-toast")).toBeNull();

    toaster.info("Update available", {
      duration: Infinity,
      cancel: { label: "Dismiss" },
    });
    await Promise.resolve();
    expect(region.querySelector("ui-toast")).toBeTruthy();

    const dismissRes = await agent.act({
      steps: [{ ref: "Dismiss", action: "press" }],
    });
    await Promise.resolve();
    expect(dismissRes.ok, dismissRes.error?.message).toBe(true);
    expect(region.querySelector("ui-toast")).toBeNull();
  });
});
