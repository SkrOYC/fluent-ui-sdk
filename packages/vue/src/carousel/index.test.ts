import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/vue";
import { nextTick } from "vue";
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
} from "./index.js";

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

beforeEach(() => {
  mockCarouselLayout();
});

afterEach(() => {
  cleanup();
  restoreCarouselLayout();
});

describe("Fluent Vue Carousel", () => {
  it("renders Fluent carousel attributes, navigates pages via click and agent next", async () => {
    render({
      components: {
        Carousel,
        CarouselContent,
        CarouselIndicator,
        CarouselIndicatorGroup,
        CarouselItem,
        CarouselNext,
        CarouselPrevious,
        CarouselViewport,
      },
      template: `
        <Carousel aria-label="Featured" appearance="elevated" :defaultPage="1">
          <CarouselViewport>
            <CarouselContent>
              <CarouselItem>Slide 1</CarouselItem>
              <CarouselItem>Slide 2</CarouselItem>
              <CarouselItem>Slide 3</CarouselItem>
            </CarouselContent>
          </CarouselViewport>
          <CarouselPrevious aria-label="Previous slide">Prev</CarouselPrevious>
          <CarouselNext aria-label="Next slide">Next</CarouselNext>
          <CarouselIndicatorGroup aria-label="Choose slide">
            <CarouselIndicator :page="1" aria-label="Page 1" />
            <CarouselIndicator :page="2" aria-label="Page 2" />
            <CarouselIndicator :page="3" aria-label="Page 3" />
          </CarouselIndicatorGroup>
        </Carousel>
      `,
    });
    await nextTick();

    const region = screen.getByRole("region", { name: "Featured" });
    expect(region.getAttribute("data-fluent")).toBe("carousel");
    expect(region.getAttribute("data-appearance")).toBe("elevated");

    const nextBtn = screen.getByRole("button", { name: "Next slide" });
    await fireEvent.click(nextBtn);
    await nextTick();

    const page2Tab = screen.getByRole("tab", { name: "Page 2" });
    expect(page2Tab.getAttribute("aria-selected")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Featured", action: "next" }],
    });
    expect(res.ok).toBe(true);
    await nextTick();

    const page3Tab = screen.getByRole("tab", { name: "Page 3" });
    expect(page3Tab.getAttribute("aria-selected")).toBe("true");
  });
});
