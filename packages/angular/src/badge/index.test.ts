import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { Badge, BadgeIcon } from "../../dist/badge/index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Badge", () => {
  it("renders Fluent Badge in DOM with variants and icon slot", () => {
    @Component({
      standalone: true,
      imports: [Badge, BadgeIcon],
      template: `
        <span fluentBadge appearance="tint" color="success" shape="rounded" size="large" iconPosition="after">
          <span fluentBadgeIcon>*</span>
          Active
        </span>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const badgeEl = fixture.nativeElement.querySelector('[data-fluent="badge"]') as HTMLElement;
    expect(badgeEl.dataset.appearance).toBe("tint");
    expect(badgeEl.dataset.color).toBe("success");
    expect(badgeEl.dataset.shape).toBe("rounded");
    expect(badgeEl.dataset.size).toBe("large");
    expect(badgeEl.dataset.iconPosition).toBe("after");
    expect(badgeEl.textContent).toContain("Active");
    expect(badgeEl.querySelector('[data-fluent="badge-icon"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    );
  });
});
