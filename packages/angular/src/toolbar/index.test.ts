import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import {
  Toolbar,
  ToolbarButton,
  ToolbarDivider,
  ToolbarGroup,
} from "../../dist/toolbar/index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

const onBoldSpy = vi.fn<(...args: unknown[]) => void>();

@Component({
  standalone: true,
  imports: [Toolbar, ToolbarButton, ToolbarDivider, ToolbarGroup],
  template: `
    <div fluentToolbar size="small" aria-label="Formatting">
      <div fluentToolbarGroup aria-label="Text styles">
        <button fluentToolbarButton appearance="primary" (click)="onBold()">Bold</button>
        <button fluentToolbarButton>Italic</button>
      </div>
      <div fluentToolbarDivider></div>
      <button fluentToolbarButton>Underline</button>
    </div>
  `,
})
class ToolbarHost {
  onBold() {
    onBoldSpy();
  }
}

afterEach(() => {
  TestBed.resetTestingModule();
  onBoldSpy.mockReset();
});

describe("Fluent Angular Toolbar", () => {
  it("renders toolbar with Fluent attributes, handles click, and supports agent press", async () => {
    const fixture = TestBed.createComponent(ToolbarHost);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const toolbar = root.querySelector('[role="toolbar"]') as HTMLElement;
    expect(toolbar).not.toBeNull();
    expect(toolbar.getAttribute("data-fluent")).toBe("toolbar");
    expect(toolbar.getAttribute("data-size")).toBe("small");

    const bold = root.querySelector('[data-fluent="toolbar-button"]') as HTMLButtonElement;
    expect(bold.getAttribute("data-appearance")).toBe("primary");

    bold.click();
    fixture.detectChanges();
    expect(onBoldSpy).toHaveBeenCalledTimes(1);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Bold", action: "press" }],
    });
    expect(res.ok).toBe(true);
    expect(onBoldSpy).toHaveBeenCalledTimes(2);
  });
});
