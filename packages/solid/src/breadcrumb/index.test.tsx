import { render } from "@solidjs/web";
import { flush } from "solid-js";
import { afterEach, describe, expect, it } from "vitest";
import {
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbDivider,
  BreadcrumbItem,
  BreadcrumbList,
} from "./index.js";
import { must } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

let dispose: (() => void) | null = null;
let container: HTMLDivElement | null = null;

afterEach(() => {
  dispose?.();
  dispose = null;
  container?.remove();
  container = null;
});

describe("Solid Breadcrumb", () => {
  it("renders Fluent Breadcrumb with nav landmark, aria-current, and size/focusMode attributes", () => {
    container = document.createElement("div");
    document.body.appendChild(container);

    dispose = render(
      () => (
        <Breadcrumb size="large" focusMode="arrow" label="Path">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbButton type="button">Home</BreadcrumbButton>
            </BreadcrumbItem>
            <BreadcrumbDivider>/</BreadcrumbDivider>
            <BreadcrumbItem>
              <BreadcrumbButton type="button" current>
                Settings
              </BreadcrumbButton>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      ),
      container,
    );
    flush();

    const nav = must(container.querySelector("nav"));
    const buttons = container.querySelectorAll("button");
    expect(nav.getAttribute("aria-label")).toBe("Path");
    expect(nav.getAttribute("data-size")).toBe("large");
    expect(nav.getAttribute("data-focus-mode")).toBe("arrow");
    expect(buttons[1]?.getAttribute("aria-current")).toBe("page");
    expect(
      container.querySelector('[data-fluent="breadcrumb-divider"]')?.getAttribute("aria-hidden"),
    ).toBe("true");
  });
});
