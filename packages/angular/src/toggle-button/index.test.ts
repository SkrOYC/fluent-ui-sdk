import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../../dist/agent/index.js";
import { ToggleButton } from "../../dist/toggle-button/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular ToggleButton", () => {
  it("renders Fluent ToggleButton in DOM with variants, click toggle, and agent support", async () => {
    @Component({
      standalone: true,
      imports: [ToggleButton],
      template: ` <button fluentToggleButton appearance="subtle" size="small">Mute audio</button> `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const agent = createAgent();

    const button = asInstance(fixture.nativeElement.querySelector("button"), HTMLButtonElement);
    expect(button.getAttribute("data-fluent")).toBe("toggle-button");
    expect(button.getAttribute("data-appearance")).toBe("subtle");
    expect(button.getAttribute("data-size")).toBe("small");
    expect(button.getAttribute("aria-pressed")).toBe("false");

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute("aria-pressed")).toBe("true");

    const toggleResult = await agent.act({
      steps: [{ ref: "Mute audio", action: "toggle" }],
    });
    fixture.detectChanges();
    expect(toggleResult.ok, toggleResult.error?.message).toBe(true);
    expect(button.getAttribute("aria-pressed")).toBe("false");
  });
});
