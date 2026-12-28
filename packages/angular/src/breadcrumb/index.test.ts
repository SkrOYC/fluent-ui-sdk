import { Component } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { describe, expect, it } from "vitest"
import {
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbDivider,
  BreadcrumbItem,
  BreadcrumbList,
} from "../../dist/breadcrumb/index.js"

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true

describe("Angular Breadcrumb", () => {
  it("renders Fluent Breadcrumb with nav landmark, aria-current, and size/focusMode attributes", () => {
    @Component({
      standalone: true,
      imports: [
        Breadcrumb,
        BreadcrumbList,
        BreadcrumbItem,
        BreadcrumbButton,
        BreadcrumbDivider,
      ],
      template: `
        <nav fluentBreadcrumb size="large" focusMode="arrow" label="Path">
          <ol fluentBreadcrumbList>
            <li fluentBreadcrumbItem>
              <button type="button" fluentBreadcrumbButton>Home</button>
            </li>
            <li fluentBreadcrumbDivider>/</li>
            <li fluentBreadcrumbItem>
              <button type="button" fluentBreadcrumbButton current>Settings</button>
            </li>
          </ol>
        </nav>
      `,
    })
    class HostComponent {}

    const fixture = TestBed.createComponent(HostComponent)
    fixture.detectChanges()

    const host = fixture.nativeElement as HTMLElement
    const nav = must(host.querySelector("nav"))
    const buttons = host.querySelectorAll("button")
    expect(nav.getAttribute("aria-label")).toBe("Path")
    expect(nav.getAttribute("data-size")).toBe("large")
    expect(nav.getAttribute("data-focus-mode")).toBe("arrow")
    expect(buttons[1]?.getAttribute("aria-current")).toBe("page")
    expect(host.querySelector('[data-fluent="breadcrumb-divider"]')?.getAttribute("aria-hidden")).toBe("true")
    fixture.destroy()
  })
})
