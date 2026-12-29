import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";
import { afterEach, describe, expect, it } from "vitest";
import { Checkbox } from "../dist/checkbox/index.js";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "../dist/dialog/index.js";
import {
  Drawer,
  DrawerBackdrop,
  DrawerContent,
  DrawerHandle,
  DrawerTitle,
  DrawerTrigger,
} from "../dist/drawer/index.js";
import { Link } from "../dist/link/index.js";
import { ColorSwatch, SwatchPicker, SwatchPickerGroup } from "../dist/swatch-picker/index.js";
import { Tree, TreeItem, TreeItemLabel } from "../dist/tree/index.js";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Wave 4 adapter contracts", () => {
  it("guards disabled Link href/target/rel and prevents click propagation", () => {
    @Component({
      standalone: true,
      imports: [Link],
      template: `
        <div (click)="clicks = clicks + 1">
          <a
            fluentLink
            href="https://example.invalid/ng"
            target="_blank"
            rel="noopener"
            [disabled]="true"
            (action)="clicks = clicks + 1"
          >
            Disabled NG Link
          </a>
        </div>
      `,
    })
    class Host {
      clicks = 0;
    }

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const anchor = asInstance(fixture.nativeElement.querySelector("a"), HTMLAnchorElement);
    expect(anchor.getAttribute("data-fluent")).toBe("link");
    expect(anchor.hasAttribute("href")).toBe(false);
    expect(anchor.getAttribute("target")).toBe("_blank");
    expect(anchor.getAttribute("rel")).toBe("noopener");
    expect(anchor.getAttribute("role")).toBe("link");
    expect(anchor.getAttribute("aria-disabled")).toBe("true");

    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    anchor.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(fixture.componentInstance.clicks).toBe(0);
  });

  it("supports Checkbox indeterminate, Dialog/Drawer instance id preservation, inline Drawer, Tree, and SwatchPicker", () => {
    @Component({
      standalone: true,
      imports: [
        Checkbox,
        Dialog,
        DialogTrigger,
        DialogContent,
        DialogTitle,
        Drawer,
        DrawerTrigger,
        DrawerBackdrop,
        DrawerHandle,
        DrawerContent,
        DrawerTitle,
        Tree,
        TreeItem,
        TreeItemLabel,
        SwatchPicker,
        SwatchPickerGroup,
        ColorSwatch,
      ],
      template: `
        <button type="button" fluentCheckbox [indeterminate]="true" aria-label="Mixed">
          <span fluentCheckboxIndicator>-</span>
        </button>

        <div fluentDialog modalType="alert">
          <button type="button" uiDialogTrigger>Open Dialog</button>
          <div fluentDialogContent>
            <h2 fluentDialogTitle>Confirm</h2>
          </div>
        </div>

        <div fluentDrawer type="inline" position="end">
          <button type="button" fluentDrawerTrigger>Open Inline</button>
          <div fluentDrawerBackdrop></div>
          <div fluentDrawerHandle></div>
          <div fluentDrawerContent size="medium">
            <h2 fluentDrawerTitle>Side Panel</h2>
          </div>
        </div>

        <div fluentTree aria-label="NG Tree">
          <div fluentTreeItem value="node">
            <span fluentTreeItemLabel>Node</span>
          </div>
        </div>

        <div fluentSwatchPicker aria-label="NG Swatches">
          <div fluentSwatchPickerGroup>
            <button type="button" fluentColorSwatch value="#0f6cbd" aria-label="Blue"></button>
          </div>
        </div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const checkbox = asInstance(
      fixture.nativeElement.querySelector("[data-fluent='checkbox']"),
      HTMLElement,
    );
    expect(checkbox.getAttribute("aria-checked")).toBe("mixed");

    const dialogTrigger = asInstance(
      fixture.nativeElement.querySelector("[uiDialogTrigger]"),
      HTMLButtonElement,
    );
    dialogTrigger.click();
    fixture.detectChanges();
    const dialogContent = asInstance(
      document.querySelector("[data-fluent='dialog-content']"),
      HTMLElement,
    );
    const labelledBy = dialogContent.getAttribute("aria-labelledby");
    expect(labelledBy).toBeTruthy();
    expect(labelledBy).not.toContain("undefined");

    const drawerContent = asInstance(
      fixture.nativeElement.querySelector("[data-fluent='drawer-content']"),
      HTMLElement,
    );
    expect(drawerContent.getAttribute("data-type")).toBe("inline");
    const backdrop = asInstance(
      fixture.nativeElement.querySelector("[data-fluent='drawer-backdrop']"),
      HTMLElement,
    );
    const handle = asInstance(
      fixture.nativeElement.querySelector("[data-fluent='drawer-handle']"),
      HTMLElement,
    );
    expect(backdrop.hidden).toBe(true);
    expect(handle.hidden).toBe(true);

    expect(fixture.nativeElement.querySelector("[data-fluent='tree']")).not.toBeNull();
    expect(fixture.nativeElement.querySelector("[data-fluent='swatch-picker']")).not.toBeNull();
    expect(
      fixture.nativeElement.querySelector("[data-fluent='swatch-picker-swatch']"),
    ).not.toBeNull();
  });
});
