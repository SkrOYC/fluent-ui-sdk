import { cleanup, render, screen } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import ProgressBarFixture from "../../test/progress-bar/ProgressBarFixture.svelte";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte ProgressBar", () => {
  it("renders determinate and indeterminate Fluent ProgressBars", () => {
    const { container } = render(ProgressBarFixture);

    const detBar = screen.getByRole("progressbar", { name: "Upload progress" });
    expect(detBar.getAttribute("aria-valuenow")).toBe("0.5");
    expect(detBar.getAttribute("aria-valuemax")).toBe("1");

    const fluentBars = container.querySelectorAll('[data-fluent="progress-bar"]');
    const first = asInstance(fluentBars[0], HTMLElement);
    expect(first.dataset["shape"]).toBe("square");
    expect(first.dataset["thickness"]).toBe("large");
    expect(first.dataset["color"]).toBe("success");

    const second = asInstance(fluentBars[1], HTMLElement);
    expect(second.hasAttribute("data-indeterminate")).toBe(true);
  });
});
