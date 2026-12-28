import { cleanup, render } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import BadgeFixture from "../../test/badge/BadgeFixture.svelte";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte Badge", () => {
  it("renders Fluent Badge variants, icon slot, and reactive updates", async () => {
    const { container, rerender } = render(BadgeFixture);

    const badgeEl = asInstance(container.querySelector('[data-fluent="badge"]'), HTMLElement);
    expect(badgeEl.dataset["appearance"]).toBe("tint");
    expect(badgeEl.dataset["color"]).toBe("success");
    expect(badgeEl.dataset["shape"]).toBe("rounded");
    expect(badgeEl.dataset["size"]).toBe("large");
    expect(badgeEl.dataset["iconPosition"]).toBe("after");
    expect(badgeEl.textContent).toContain("Active");
    expect(badgeEl.querySelector('[data-fluent="badge-icon"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    );

    await rerender({ appearance: "outline", color: "warning", shape: "square" });
    expect(badgeEl.dataset["appearance"]).toBe("outline");
    expect(badgeEl.dataset["color"]).toBe("warning");
    expect(badgeEl.dataset["shape"]).toBe("square");
  });
});
