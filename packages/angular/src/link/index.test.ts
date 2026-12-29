import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Link } from "../../dist/link/index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Link", () => {
  it("renders Fluent Link in DOM with variants, click activation, and agent press", async () => {
    const onAction = vi.fn<(...args: unknown[]) => void>();

    @Component({
      standalone: true,
      imports: [Link],
      template: `<button fluentLink appearance="subtle" [inline]="true" (action)="handleAction()">
        Learn more
      </button>`,
    })
    class Host {
      handleAction() {
        onAction();
      }
    }

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const linkEl = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="link"]'),
      HTMLElement,
    );
    expect(linkEl.dataset["appearance"]).toBe("subtle");
    expect(linkEl.dataset["inline"]).toBe("true");

    linkEl.click();
    expect(onAction).toHaveBeenCalledTimes(1);

    const agent = createAgent();
    const result = await agent.act({
      steps: [{ ref: "Learn more", action: "press" }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(onAction).toHaveBeenCalledTimes(2);
  });
});
