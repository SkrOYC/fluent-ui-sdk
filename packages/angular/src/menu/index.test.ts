import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "../../dist/menu/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}
if (typeof Element.prototype.scrollIntoView !== "function") {
  Element.prototype.scrollIntoView = () => {};
}

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("Angular Menu", () => {
  it("opens, selects items, applies Fluent attributes, and supports agent press", async () => {
    const onSelect = vi.fn<(...args: unknown[]) => void>();

    @Component({
      standalone: true,
      imports: [
        Menu,
        MenuTrigger,
        MenuContent,
        MenuGroup,
        MenuGroupLabel,
        MenuItem,
        MenuShortcut,
        MenuSeparator,
        MenuCheckboxItem,
      ],
      template: `
        <div uiMenu>
          <button type="button" uiMenuTrigger>File</button>
          <div fluentMenuContent>
            <div fluentMenuGroup>
              <div fluentMenuGroupLabel>Document</div>
              <div fluentMenuItem value="new" shortcut="mod+n" (select)="handleSelect()">
                New file
                <span fluentMenuShortcut></span>
              </div>
            </div>
            <div fluentMenuSeparator></div>
            <div fluentMenuCheckboxItem value="autosave">Auto save</div>
          </div>
        </div>
      `,
    })
    class TestHost {
      handleSelect() {
        onSelect("new");
      }
    }

    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();

    const trigger = asInstance(fixture.nativeElement.querySelector("button"), HTMLButtonElement);
    trigger.click();
    fixture.detectChanges();

    const menu = document.querySelector<HTMLElement>('[data-fluent="menu-content"]');
    expect(menu).not.toBeNull();
    expect(menu?.getAttribute("role")).toBe("menu");
    expect(menu?.hasAttribute("data-open")).toBe(true);

    const item = menu?.querySelector<HTMLElement>('[data-fluent="menu-item"]');
    item?.click();
    fixture.detectChanges();
    expect(onSelect).toHaveBeenCalledWith("new");
    expect(menu?.hasAttribute("data-open")).toBe(false);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "File", action: "press" }],
    });
    fixture.detectChanges();
    expect(res.ok, res.error?.message).toBe(true);
    expect(menu?.hasAttribute("data-open")).toBe(true);

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    fixture.detectChanges();
    expect(menu?.hasAttribute("data-open")).toBe(false);
  });
});
