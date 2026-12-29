import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { createAgent } from "@ui-sdk/core/agent";
import { describe, expect, it } from "vitest";
import {
  FluentToastRegion,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  createToaster,
} from "../../dist/toast/index.js";

globalThis.__UI_SDK_STRICT__ = true;

describe("Angular Toast", () => {
  it("renders toasts from toaster, applies Fluent attributes, and supports agent press", async () => {
    const toaster = createToaster();
    let undone = false;

    @Component({
      standalone: true,
      imports: [
        ToastRegion,
        FluentToastRegion,
        Toast,
        ToastTitle,
        ToastDescription,
        ToastAction,
        ToastClose,
      ],
      template: `
        <section
          uiToastRegion
          fluentToastRegion
          #region="uiToastRegion"
          [toaster]="toaster"
          side="bottom"
          align="end"
          aria-label="Notifications"
        >
          @for (item of region.state().toasts; track item.toast.id) {
            <li [fluentToast]="item.toast" appearance="inverted" intent="success">
              <div fluentToastTitle></div>
              <div fluentToastDescription></div>
              <button type="button" fluentToastAction [dismiss]="false" (action)="onUndo()">
                Undo
              </button>
              <button type="button" fluentToastClose>Dismiss</button>
            </li>
          }
        </section>
      `,
    })
    class HostComponent {
      readonly toaster = toaster;
      onUndo() {
        undone = true;
      }
    }

    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    toaster.success("File saved", {
      description: "All changes synced.",
      duration: Infinity,
    });
    fixture.detectChanges();

    const toastEl = document.querySelector<HTMLElement>('[data-fluent="toast"]');
    expect(toastEl?.getAttribute("data-appearance")).toBe("inverted");
    expect(toastEl?.getAttribute("data-intent")).toBe("success");
    expect(document.body.textContent).toContain("File saved");

    const agent = createAgent();
    const actionRes = await agent.act({
      steps: [{ ref: "Undo", action: "press" }],
    });
    fixture.detectChanges();
    expect(actionRes.ok, actionRes.error?.message).toBe(true);
    expect(undone).toBe(true);
    expect(document.querySelector('[data-fluent="toast"]')).toBeTruthy();

    const dismissRes = await agent.act({
      steps: [{ ref: "Dismiss", action: "press" }],
    });
    fixture.detectChanges();
    expect(dismissRes.ok, dismissRes.error?.message).toBe(true);
    expect(document.querySelector('[data-fluent="toast"]')).toBeNull();
    fixture.destroy();
  });
});
