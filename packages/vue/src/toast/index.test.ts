import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import { createApp, h, nextTick, type App } from "vue";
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

let app: App<Element> | null = null;
let container: HTMLDivElement | null = null;

afterEach(() => {
  app?.unmount();
  app = null;
  container?.remove();
  container = null;
});

describe("Vue Toast", () => {
  it("renders toasts from toaster, applies Fluent attributes, and supports agent press", async () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    const toaster = createToaster();
    let undone = false;

    app = createApp({
      render() {
        return h(
          ToastRegion,
          { toaster, side: "bottom", align: "end", "aria-label": "Notifications" },
          {
            default: ({ toast: t }: { toast: { title?: string; description?: string } }) =>
              h(Toast, { appearance: "inverted", intent: "success" }, () => [
                h(ToastTitle, null, () => t.title),
                h(ToastDescription, null, () => t.description),
                h(
                  ToastAction,
                  {
                    dismiss: false,
                    onAction: () => {
                      undone = true;
                    },
                  },
                  () => "Undo",
                ),
                h(ToastClose, null, () => "Dismiss"),
              ]),
          },
        );
      },
    });
    app.mount(container);
    await nextTick();

    toaster.success("File saved", {
      description: "All changes synced.",
      duration: Infinity,
    });
    await nextTick();

    const toastEl = document.querySelector<HTMLElement>('[data-fluent="toast"]');
    expect(toastEl?.getAttribute("data-appearance")).toBe("inverted");
    expect(toastEl?.getAttribute("data-intent")).toBe("success");
    expect(document.body.textContent).toContain("File saved");

    const agent = createAgent();
    const actionRes = await agent.act({
      steps: [{ ref: "Undo", action: "press" }],
    });
    await nextTick();
    expect(actionRes.ok, actionRes.error?.message).toBe(true);
    expect(undone).toBe(true);
    expect(document.querySelector('[data-fluent="toast"]')).toBeTruthy();

    const dismissRes = await agent.act({
      steps: [{ ref: "Dismiss", action: "press" }],
    });
    await nextTick();
    expect(dismissRes.ok, dismissRes.error?.message).toBe(true);
    expect(document.querySelector('[data-fluent="toast"]')).toBeNull();
  });
});
