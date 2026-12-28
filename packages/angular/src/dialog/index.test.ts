import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../../dist/agent/index.js";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../../dist/dialog/index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Dialog", () => {
  it("renders Fluent Dialog directives, opens via trigger, closes via close button, and supports agent press", async () => {
    @Component({
      standalone: true,
      imports: [
        Dialog,
        DialogTrigger,
        DialogBackdrop,
        DialogContent,
        DialogTitle,
        DialogDescription,
        DialogClose,
      ],
      template: `
        <div fluentDialog>
          <button type="button" uiDialogTrigger>Open dialog</button>
          <div fluentDialogBackdrop></div>
          <div fluentDialogContent>
            <h2 fluentDialogTitle>Delete item</h2>
            <p fluentDialogDescription>This action cannot be undone.</p>
            <button type="button" fluentDialogClose>Close</button>
          </div>
        </div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const agent = createAgent();

    const trigger = fixture.nativeElement.querySelector(
      "button[uiDialogTrigger]",
    ) as HTMLButtonElement;
    const dialog = document.querySelector("[data-fluent='dialog-content']") as HTMLElement;
    expect(dialog.hasAttribute("data-open")).toBe(false);

    trigger.click();
    fixture.detectChanges();

    expect(dialog.getAttribute("role")).toBe("dialog");
    expect(dialog.hasAttribute("data-open")).toBe(true);
    expect(
      (dialog.querySelector("[data-fluent='dialog-title']") as HTMLElement)?.textContent,
    ).toBe("Delete item");
    expect(
      (dialog.querySelector("[data-fluent='dialog-description']") as HTMLElement)?.textContent,
    ).toBe("This action cannot be undone.");

    const closeBtn = dialog.querySelector(
      "[data-fluent='dialog-close']",
    ) as HTMLButtonElement;
    closeBtn.click();
    fixture.detectChanges();
    expect(dialog.hasAttribute("data-open")).toBe(false);

    const openResult = await agent.act({
      steps: [{ ref: "Open dialog", action: "press" }],
    });
    fixture.detectChanges();
    expect(openResult.ok, openResult.error?.message).toBe(true);
    expect(dialog.hasAttribute("data-open")).toBe(true);
  });
});
