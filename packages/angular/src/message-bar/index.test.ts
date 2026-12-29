import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../../dist/agent/index.js";
import {
  MessageBar,
  MessageBarActions,
  MessageBarBody,
  MessageBarDismiss,
  MessageBarTitle,
} from "../../dist/message-bar/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular MessageBar", () => {
  it("renders intent semantics and dismisses via agent action", async () => {
    @Component({
      standalone: true,
      imports: [MessageBar, MessageBarBody, MessageBarTitle, MessageBarActions, MessageBarDismiss],
      template: `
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
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const agent = createAgent();

    const alert = asInstance(fixture.nativeElement.querySelector('[role="alert"]'), HTMLElement);
    expect(alert.getAttribute("data-intent")).toBe("error");

    const result = await agent.act({
      steps: [{ ref: "Sync error", action: "dismiss" }],
    });
    fixture.detectChanges();
    expect(result.ok, result.error?.message).toBe(true);
    expect(alert.hasAttribute("data-dismissed")).toBe(true);
  });
});
