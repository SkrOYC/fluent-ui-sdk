import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "../../dist/carousel/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

const origClientWidth = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "clientWidth");
const origScrollWidth = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollWidth");
const origOffsetWidth = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "offsetWidth");
const origOffsetLeft = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "offsetLeft");

function mockCarouselLayout(): void {
  Object.defineProperty(HTMLElement.prototype, "clientWidth", {
    configurable: true,
    get(this: HTMLElement) {
      if (
        this.getAttribute("data-slot") === "carousel-viewport" ||
        this.getAttribute("data-fluent") === "carousel-viewport"
      ) {
        return 300;
      }
      return origClientWidth?.get ? origClientWidth.get.call(this) : 0;
    },
  });
  Object.defineProperty(HTMLElement.prototype, "scrollWidth", {
    configurable: true,
    get(this: HTMLElement) {
      if (
        this.getAttribute("data-slot") === "carousel-viewport" ||
        this.getAttribute("data-fluent") === "carousel-viewport"
      ) {
        return 900;
      }
      return origScrollWidth?.get ? origScrollWidth.get.call(this) : 0;
    },
  });
  Object.defineProperty(HTMLElement.prototype, "offsetWidth", {
    configurable: true,
    get(this: HTMLElement) {
      if (
        this.getAttribute("data-slot") === "carousel-item" ||
        this.getAttribute("data-fluent") === "carousel-item"
      ) {
        return 300;
      }
      return origOffsetWidth?.get ? origOffsetWidth.get.call(this) : 0;
    },
  });
  Object.defineProperty(HTMLElement.prototype, "offsetLeft", {
    configurable: true,
    get(this: HTMLElement) {
      if (
        this.getAttribute("data-slot") === "carousel-item" ||
        this.getAttribute("data-fluent") === "carousel-item"
      ) {
        const siblings = Array.from(this.parentElement?.children ?? []);
        return Math.max(0, siblings.indexOf(this)) * 300;
      }
      return origOffsetLeft?.get ? origOffsetLeft.get.call(this) : 0;
    },
  });
}

function restoreCarouselLayout(): void {
  if (origClientWidth) Object.defineProperty(HTMLElement.prototype, "clientWidth", origClientWidth);
  if (origScrollWidth) Object.defineProperty(HTMLElement.prototype, "scrollWidth", origScrollWidth);
  if (origOffsetWidth) Object.defineProperty(HTMLElement.prototype, "offsetWidth", origOffsetWidth);
  if (origOffsetLeft) Object.defineProperty(HTMLElement.prototype, "offsetLeft", origOffsetLeft);
}

@Component({
  standalone: true,
  imports: [
    Carousel,
    CarouselContent,
    CarouselIndicator,
    CarouselIndicatorGroup,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    CarouselViewport,
  ],
  template: `
    <div fluentCarousel appearance="elevated" [defaultPage]="1" aria-label="Featured">
      <div fluentCarouselViewport>
        <div fluentCarouselContent>
          <div fluentCarouselItem>Slide 1</div>
          <div fluentCarouselItem>Slide 2</div>
          <div fluentCarouselItem>Slide 3</div>
        </div>
      </div>
      <button fluentCarouselPrevious aria-label="Previous slide">Prev</button>
      <button fluentCarouselNext aria-label="Next slide">Next</button>
      <div fluentCarouselIndicatorGroup aria-label="Choose slide">
        <button fluentCarouselIndicator [page]="1" aria-label="Page 1"></button>
        <button fluentCarouselIndicator [page]="2" aria-label="Page 2"></button>
        <button fluentCarouselIndicator [page]="3" aria-label="Page 3"></button>
      </div>
    </div>
  `,
})
class CarouselHost {}

beforeEach(() => {
  mockCarouselLayout();
});

afterEach(() => {
  TestBed.resetTestingModule();
  restoreCarouselLayout();
});

describe("Fluent Angular Carousel", () => {
  it("renders Fluent carousel attributes, navigates pages via click and agent next", async () => {
    const fixture = TestBed.createComponent(CarouselHost);
    fixture.detectChanges();

    const root = asInstance(fixture.nativeElement, HTMLElement);
    const region = asInstance(root.querySelector('[role="region"]'), HTMLElement);
    expect(region).not.toBeNull();
    expect(region.getAttribute("data-fluent")).toBe("carousel");
    expect(region.getAttribute("data-appearance")).toBe("elevated");

    const nextBtn = asInstance(
      root.querySelector('[data-fluent="carousel-next"]'),
      HTMLButtonElement,
    );
    nextBtn.click();
    fixture.detectChanges();

    const page2Tab = asInstance(root.querySelector('[aria-label="Page 2"]'), HTMLElement);
    expect(page2Tab.getAttribute("aria-selected")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Featured", action: "next" }],
    });
    expect(res.ok).toBe(true);
    fixture.detectChanges();

    const page3Tab = asInstance(root.querySelector('[aria-label="Page 3"]'), HTMLElement);
    expect(page3Tab.getAttribute("aria-selected")).toBe("true");
  });
});
