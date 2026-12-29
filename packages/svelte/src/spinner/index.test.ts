import { cleanup, render, screen } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import SpinnerFixture from "../../test/spinner/SpinnerFixture.svelte";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte Spinner", () => {
  it("renders Fluent Spinner with progressbar role, linked label, and reactive variants", async () => {
    const { container, rerender } = render(SpinnerFixture);

    const bar = screen.getByRole("progressbar", { name: "Loading data" });
    expect(bar).toBeTruthy();

    const spinnerEl = asInstance(container.querySelector('[data-fluent="spinner"]'), HTMLElement);
    expect(spinnerEl.dataset["appearance"]).toBe("inverted");
    expect(spinnerEl.dataset["size"]).toBe("large");
    expect(spinnerEl.dataset["labelPosition"]).toBe("below");
    expect(
      spinnerEl.querySelector('[data-fluent="spinner-track"]')?.getAttribute("aria-hidden"),
    ).toBe("true");

    await rerender({ appearance: "primary", size: "small", labelPosition: "before" });
    expect(spinnerEl.dataset["appearance"]).toBe("primary");
    expect(spinnerEl.dataset["size"]).toBe("small");
    expect(spinnerEl.dataset["labelPosition"]).toBe("before");
  });
});
