import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import { defineFluentCarouselElements } from "./index.js";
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

beforeEach(() => {
  mockCarouselLayout();
});

afterEach(() => {
  document.body.innerHTML = "";
  restoreCarouselLayout();
});

describe("Fluent Web Carousel", () => {
  it("registers ui-carousel elements with Fluent attributes and navigates via click and agent next", async () => {
    defineFluentCarouselElements();

    document.body.innerHTML = `
      <ui-carousel data-fluent="carousel" data-appearance="elevated" class="fluent-carousel" aria-label="Featured" default-page="1">
        <ui-carousel-viewport data-fluent="carousel-viewport" class="fluent-carousel-viewport">
          <ui-carousel-content data-fluent="carousel-content" class="fluent-carousel-content">
            <ui-carousel-item data-fluent="carousel-item" class="fluent-carousel-item">Slide 1</ui-carousel-item>
            <ui-carousel-item data-fluent="carousel-item" class="fluent-carousel-item">Slide 2</ui-carousel-item>
            <ui-carousel-item data-fluent="carousel-item" class="fluent-carousel-item">Slide 3</ui-carousel-item>
          </ui-carousel-content>
        </ui-carousel-viewport>
        <ui-carousel-previous>
          <button type="button" data-fluent="carousel-previous" class="fluent-carousel-previous" aria-label="Previous slide">Prev</button>
        </ui-carousel-previous>
        <ui-carousel-next>
          <button id="next-btn" type="button" data-fluent="carousel-next" class="fluent-carousel-next" aria-label="Next slide">Next</button>
        </ui-carousel-next>
        <ui-carousel-indicator-group data-fluent="carousel-indicator-group" class="fluent-carousel-indicator-group" aria-label="Choose slide">
          <ui-carousel-indicator page="1"><button type="button" data-fluent="carousel-indicator" class="fluent-carousel-indicator" aria-label="Page 1"></button></ui-carousel-indicator>
          <ui-carousel-indicator page="2"><button id="page-2" type="button" data-fluent="carousel-indicator" class="fluent-carousel-indicator" aria-label="Page 2"></button></ui-carousel-indicator>
          <ui-carousel-indicator page="3"><button id="page-3" type="button" data-fluent="carousel-indicator" class="fluent-carousel-indicator" aria-label="Page 3"></button></ui-carousel-indicator>
        </ui-carousel-indicator-group>
      </ui-carousel>
    `;
    await Promise.resolve();

    const root = asInstance(document.querySelector("ui-carousel"), HTMLElement);
    expect(root.getAttribute("role")).toBe("region");
    expect(root.getAttribute("data-fluent")).toBe("carousel");
    expect(root.getAttribute("data-appearance")).toBe("elevated");

    const nextBtn = asInstance(document.getElementById("next-btn"), HTMLButtonElement);
    nextBtn.click();
    await Promise.resolve();

    const page2 = asInstance(document.getElementById("page-2"), HTMLButtonElement);
    expect(page2.getAttribute("aria-selected")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Featured", action: "next" }],
    });
    expect(res.ok).toBe(true);
    await Promise.resolve();

    const page3 = asInstance(document.getElementById("page-3"), HTMLButtonElement);
    expect(page3.getAttribute("aria-selected")).toBe("true");
  });
});
