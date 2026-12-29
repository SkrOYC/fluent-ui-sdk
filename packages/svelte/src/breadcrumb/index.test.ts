import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it } from "vitest";
import BreadcrumbFixture from "../../test/breadcrumb/BreadcrumbFixture.svelte";
import { must } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

let target: HTMLDivElement | null = null;
let instance: Record<string, unknown> | null = null;

afterEach(async () => {
  if (instance) {
    await unmount(instance);
    instance = null;
  }
  target?.remove();
  target = null;
});

describe("Svelte Breadcrumb", () => {
  it("renders Fluent Breadcrumb with nav landmark, aria-current, and size/focusMode attributes", () => {
    target = document.createElement("div");
    document.body.appendChild(target);

    instance = mount(BreadcrumbFixture, { target });
    flushSync();

    const nav = must(target.querySelector("nav"));
    const buttons = target.querySelectorAll("button");
    expect(nav.getAttribute("aria-label")).toBe("Path");
    expect(nav.getAttribute("data-size")).toBe("large");
    expect(nav.getAttribute("data-focus-mode")).toBe("arrow");
    expect(buttons[1]?.getAttribute("aria-current")).toBe("page");
    expect(
      target.querySelector('[data-fluent="breadcrumb-divider"]')?.getAttribute("aria-hidden"),
    ).toBe("true");
  });
});
