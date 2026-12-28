import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../../dist/agent/index.js";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "../../dist/drawer/index.js";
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

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Drawer", () => {
  it("renders Fluent Drawer directives with position/type variants, opens/closes, and supports agent press", async () => {
    @Component({
      standalone: true,
      imports: [
        Drawer,
        DrawerTrigger,
        DrawerBackdrop,
        DrawerContent,
        DrawerTitle,
        DrawerDescription,
        DrawerClose,
      ],
      template: `
        <div fluentDrawer type="overlay" position="end">
          <button type="button" uiDrawerTrigger>Open drawer</button>
          <div fluentDrawerBackdrop></div>
          <div fluentDrawerContent size="medium" [separator]="true">
            <h2 fluentDrawerTitle>Details</h2>
            <p fluentDrawerDescription>Inspect item properties.</p>
            <button type="button" fluentDrawerClose>Close</button>
          </div>
        </div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const agent = createAgent();

    const trigger = asInstance(
      fixture.nativeElement.querySelector("button[uiDrawerTrigger]"),
      HTMLButtonElement,
    );
    const drawer = asInstance(
      document.querySelector("[data-fluent='drawer-content']"),
      HTMLElement,
    );
    expect(drawer.hasAttribute("data-open")).toBe(false);
    expect(drawer.dataset["size"]).toBe("medium");
    expect(drawer.dataset["separator"]).toBe("true");

    trigger.click();
    fixture.detectChanges();

    expect(drawer.getAttribute("role")).toBe("dialog");
    expect(drawer.hasAttribute("data-open")).toBe(true);
    expect(drawer.dataset["side"]).toBe("right");

    const closeBtn = asInstance(
      drawer.querySelector("[data-fluent='drawer-close']"),
      HTMLButtonElement,
    );
    closeBtn.click();
    fixture.detectChanges();
    expect(drawer.hasAttribute("data-open")).toBe(false);

    const openResult = await agent.act({
      steps: [{ ref: "Open drawer", action: "press" }],
    });
    fixture.detectChanges();
    expect(openResult.ok, openResult.error?.message).toBe(true);
    expect(drawer.hasAttribute("data-open")).toBe(true);
  });
});
