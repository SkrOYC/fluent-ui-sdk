import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { Avatar, AvatarFallback, AvatarImage } from "../../dist/avatar/index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Avatar", () => {
  it("renders Fluent Avatar in DOM with variants and fallback initials", () => {
    @Component({
      standalone: true,
      imports: [Avatar, AvatarImage, AvatarFallback],
      template: `
        <span fluentAvatar [size]="48" shape="square" color="brand" active="active">
          <img uiAvatarImage src="https://example.invalid/ada.png" alt="Ada Lovelace" />
          <span uiAvatarFallback>AL</span>
        </span>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const avatarEl = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="avatar"]'),
      HTMLElement,
    );
    expect(avatarEl.dataset["shape"]).toBe("square");
    expect(avatarEl.dataset["size"]).toBe("48");
    expect(avatarEl.dataset["color"]).toBe("brand");
    expect(avatarEl.dataset["active"]).toBe("active");
    expect(avatarEl.textContent).toContain("AL");
  });
});
