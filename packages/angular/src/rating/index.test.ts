import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { createAgent } from "@ui-sdk/core/agent";
import { describe, expect, it } from "vitest";
import { Rating, RatingItem } from "../../dist/rating/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

describe("@fluent-ui-sdk/angular/rating", () => {
  it("renders Fluent rating attributes and updates value via agent", async () => {
    @Component({
      standalone: true,
      imports: [Rating, RatingItem],
      template: `
        <div
          fluentRating
          #r="fluentRating"
          aria-label="Product rating"
          size="large"
          color="marigold"
          [defaultValue]="2"
          [max]="5"
        >
          @for (i of r.items(); track i) {
            <span uiRatingItem [index]="i">★</span>
          }
        </div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const root = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="rating"]'),
      HTMLElement,
    );
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-color")).toBe("marigold");
    expect(root.querySelectorAll('[data-slot="rating-item"]').length).toBe(5);
    expect(root.querySelectorAll('[data-slot="rating-item"][data-filled]').length).toBe(2);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Product rating", action: "setValue", args: [4] }],
    });
    fixture.detectChanges();
    expect(res.ok).toBe(true);
    expect(root.querySelectorAll('[data-slot="rating-item"][data-filled]').length).toBe(4);
  });
});
