import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { Badge, BadgeIcon, type BadgeAppearance, type BadgeColor } from "../../dist/badge/index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Badge", () => {
  it("renders Fluent Badge in DOM with variants, icon slot, and reactive updates", () => {
    @Component({
      standalone: true,
      imports: [Badge, BadgeIcon],
      template: `
        <span
          fluentBadge
          [appearance]="appearance()"
          [color]="color()"
          shape="rounded"
          size="large"
          iconPosition="after"
        >
          <span fluentBadgeIcon>*</span>
          Active
        </span>
      `,
    })
    class Host {
      appearance = signal<BadgeAppearance>("tint");
      color = signal<BadgeColor>("success");
    }

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const badgeEl = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="badge"]'),
      HTMLElement,
    );
    expect(badgeEl.dataset["appearance"]).toBe("tint");
    expect(badgeEl.dataset["color"]).toBe("success");
    expect(badgeEl.dataset["shape"]).toBe("rounded");
    expect(badgeEl.dataset["size"]).toBe("large");
    expect(badgeEl.dataset["iconPosition"]).toBe("after");
    expect(badgeEl.textContent).toContain("Active");
    expect(badgeEl.querySelector('[data-fluent="badge-icon"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    );

    fixture.componentInstance.appearance.set("outline");
    fixture.componentInstance.color.set("warning");
    fixture.detectChanges();
    expect(badgeEl.dataset["appearance"]).toBe("outline");
    expect(badgeEl.dataset["color"]).toBe("warning");
  });
});
