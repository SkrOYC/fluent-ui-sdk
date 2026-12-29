import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../../dist/agent/index.js";
import { Switch, SwitchThumb } from "../../dist/switch/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Switch", () => {
  it("renders Fluent Switch in DOM with variants, click toggle, and agent toggle", async () => {
    @Component({
      standalone: true,
      imports: [Switch, SwitchThumb],
      template: `
        <button fluentSwitch labelPosition="before" aria-label="Dark mode">
          <span uiSwitchThumb></span>
        </button>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const agent = createAgent();

    const sw = asInstance(
      fixture.nativeElement.querySelector('[role="switch"]'),
      HTMLButtonElement,
    );
    expect(sw.getAttribute("data-fluent")).toBe("switch");
    expect(sw.getAttribute("data-label-position")).toBe("before");
    expect(sw.getAttribute("aria-checked")).toBe("false");

    sw.click();
    fixture.detectChanges();
    expect(sw.getAttribute("aria-checked")).toBe("true");

    const toggleResult = await agent.act({
      steps: [{ ref: "Dark mode", action: "toggle" }],
    });
    fixture.detectChanges();
    expect(toggleResult.ok, toggleResult.error?.message).toBe(true);
    expect(sw.getAttribute("aria-checked")).toBe("false");
  });
});
