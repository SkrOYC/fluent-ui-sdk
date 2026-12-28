import {
  FluentProvider,
  Toast as UpstreamToast,
  ToastTitle as UpstreamToastTitle,
  webLightTheme,
} from "@fluentui/react-components";
import { act, cleanup, render } from "@testing-library/react";
import { createAgent } from "@ui-sdk/core/agent";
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

afterEach(() => {
  cleanup();
});

describe("React Toast", () => {
  it("matches upstream Fluent Toast semantics and supports toaster queue, action, dismiss, and agent press", async () => {
    const upstream = render(
      <FluentProvider theme={webLightTheme}>
        <UpstreamToast>
          <UpstreamToastTitle>Saved</UpstreamToastTitle>
        </UpstreamToast>
      </FluentProvider>,
    );
    expect(upstream.getByText("Saved")).toBeTruthy();
    cleanup();

    const toaster = createToaster();
    let undone = false;

    const view = render(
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
      </ToastRegion>,
    );

    act(() => {
      toaster.success("File saved", {
        description: "All changes synced.",
        duration: Infinity,
      });
    });

    const region = document.querySelector<HTMLElement>('[data-fluent="toast-region"]');
    const toastEl = document.querySelector<HTMLElement>('[data-fluent="toast"]');
    expect(region).toBeTruthy();
    expect(toastEl?.getAttribute("data-appearance")).toBe("inverted");
    expect(toastEl?.getAttribute("data-intent")).toBe("success");
    expect(document.body.textContent).toContain("File saved");
    expect(document.body.textContent).toContain("All changes synced.");

    const agent = createAgent();
    const actionRes = await agent.act({
      steps: [{ ref: "Undo", action: "press" }],
    });
    expect(actionRes.ok, actionRes.error?.message).toBe(true);
    expect(undone).toBe(true);
    expect(document.querySelector('[data-fluent="toast"]')).toBeTruthy();

    const dismissRes = await agent.act({
      steps: [{ ref: "Dismiss", action: "press" }],
    });
    expect(dismissRes.ok, dismissRes.error?.message).toBe(true);
    expect(document.querySelector('[data-fluent="toast"]')).toBeNull();
    view.unmount();
  });
});
