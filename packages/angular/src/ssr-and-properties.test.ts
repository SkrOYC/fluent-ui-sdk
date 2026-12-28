import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { badge } from "@fluent-ui-sdk/primitives/badge";
import { messageBar } from "@fluent-ui-sdk/primitives/message-bar";
import { checkServer } from "@ui-sdk/core/testing";
import * as fc from "fast-check";
import { afterEach, describe, expect, it } from "vitest";
import {
  Button,
  type ButtonAppearance,
  type ButtonShape,
  type ButtonSize,
} from "../dist/button/index.js";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular SSR & property invariants", () => {
  it("renders custom primitives cleanly on the server via checkServer", () => {
    const badgeHtml = checkServer(
      badge,
      { appearance: "tint", color: "success" },
      "<root>Ready</root>",
    );
    expect(badgeHtml).toContain('data-fluent="badge"');

    const msgHtml = checkServer(
      messageBar,
      { intent: "success" },
      "<root><body>Done</body></root>",
    );
    expect(msgHtml).toContain('data-intent="success"');
  });

  it("maps every Button variant combination faithfully to DOM data attributes", async () => {
    const appearances: ButtonAppearance[] = [
      "secondary",
      "primary",
      "outline",
      "subtle",
      "transparent",
    ];
    const sizes: ButtonSize[] = ["small", "medium", "large"];
    const shapes: ButtonShape[] = ["rounded", "circular", "square"];

    await fc.assert(
      fc.property(
        fc.constantFrom(...appearances),
        fc.constantFrom(...sizes),
        fc.constantFrom(...shapes),
        (appearance, size, shape) => {
          @Component({
            standalone: true,
            imports: [Button],
            template: `<button fluentButton [appearance]="appearance" [size]="size" [shape]="shape">
              Action
            </button>`,
          })
          class Host {
            appearance: ButtonAppearance = appearance;
            size: ButtonSize = size;
            shape: ButtonShape = shape;
          }

          TestBed.resetTestingModule();
          const fixture = TestBed.createComponent(Host);
          fixture.detectChanges();
          const btn = fixture.nativeElement.querySelector('button[data-fluent="button"]');
          expect(btn?.getAttribute("data-appearance")).toBe(appearance);
          expect(btn?.getAttribute("data-size")).toBe(size);
          expect(btn?.getAttribute("data-shape")).toBe(shape);
        },
      ),
      { numRuns: 15 },
    );
  });
});
