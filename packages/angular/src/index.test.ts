import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../dist/agent/index.js";
import { Button } from "../dist/button/index.js";
import {
  MessageBar,
  MessageBarActions,
  MessageBarBody,
  MessageBarDismiss,
  MessageBarTitle,
} from "../dist/message-bar/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular", () => {
  it("renders Fluent Button and MessageBar in DOM with variants, interaction, and agent support", async () => {
    @Component({
      standalone: true,
      imports: [
        Button,
        MessageBar,
        MessageBarBody,
        MessageBarTitle,
        MessageBarActions,
        MessageBarDismiss,
      ],
      template: `
        <button
          fluentButton
          appearance="primary"
          size="large"
          shape="circular"
          (click)="saved = saved + 1"
        >
          Save document
        </button>
        <div fluentMessageBar intent="error" aria-label="Sync error">
          <div fluentMessageBarBody>
            <span fluentMessageBarTitle>Sync failed</span>
            Retry in a moment.
          </div>
          <div fluentMessageBarActions>
            <button fluentMessageBarDismiss aria-label="Dismiss error">×</button>
          </div>
        </div>
      `,
    })
    class Host {
      saved = 0;
    }

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const agent = createAgent();

    const button = asInstance(
      fixture.nativeElement.querySelector('button[data-fluent="button"]'),
      HTMLButtonElement,
    );
    expect(button.getAttribute("data-appearance")).toBe("primary");
    expect(button.getAttribute("data-size")).toBe("large");
    expect(button.getAttribute("data-shape")).toBe("circular");

    button.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.saved).toBe(1);

    const alert = asInstance(fixture.nativeElement.querySelector('[role="alert"]'), HTMLElement);
    expect(alert.getAttribute("data-intent")).toBe("error");

    const dismissResult = await agent.act({
      steps: [{ ref: "Sync error", action: "dismiss" }],
    });
    fixture.detectChanges();
    expect(dismissResult.ok, dismissResult.error?.message).toBe(true);
    expect(alert.hasAttribute("data-dismissed")).toBe(true);
  });
});
