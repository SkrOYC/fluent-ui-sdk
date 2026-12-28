import { render } from "@solidjs/web";
import { createAgent } from "@ui-sdk/core/agent";
import { flush } from "solid-js";
import { afterEach, describe, expect, it } from "vitest";
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  createToaster,
} from "./index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let dispose: (() => void) | null = null;
let container: HTMLDivElement | null = null;

afterEach(() => {
  dispose?.();
  dispose = null;
  container?.remove();
  container = null;
});

describe("Solid Toast", () => {
  it("renders toasts from toaster, applies Fluent attributes, and supports agent press", async () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    const toaster = createToaster();
    let undone = false;

    dispose = render(
      () => (
        <ToastRegion toaster={toaster} side="bottom" align="end" aria-label="Notifications">
          {(t) => (
            <Toast appearance="inverted" intent="success">
              <ToastTitle>{t.title}</ToastTitle>
              <ToastDescription>{t.description}</ToastDescription>
              <ToastAction
                dismiss={false}
                onAction={() => {
                  undone = true;
                }}
              >
                Undo
              </ToastAction>
              <ToastClose>Dismiss</ToastClose>
            </Toast>
          )}
        </ToastRegion>
      ),
      container,
    );
    flush();

    toaster.success("File saved", {
      description: "All changes synced.",
      duration: Infinity,
    });
    flush();

    const toastEl = document.querySelector<HTMLElement>('[data-fluent="toast"]');
    expect(toastEl?.getAttribute("data-appearance")).toBe("inverted");
    expect(toastEl?.getAttribute("data-intent")).toBe("success");
    expect(document.body.textContent).toContain("File saved");

    const agent = createAgent();
    const actionRes = await agent.act({
      steps: [{ ref: "Undo", action: "press" }],
    });
    flush();
    expect(actionRes.ok, actionRes.error?.message).toBe(true);
    expect(undone).toBe(true);
    expect(document.querySelector('[data-fluent="toast"]')).toBeTruthy();

    const dismissRes = await agent.act({
      steps: [{ ref: "Dismiss", action: "press" }],
    });
    flush();
    expect(dismissRes.ok, dismissRes.error?.message).toBe(true);
    expect(document.querySelector('[data-fluent="toast"]')).toBeNull();
  });
});
