import { afterEach, describe, expect, it } from "vitest";
import { createApp, h } from "vue";
import { ProgressBar } from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

let root: HTMLDivElement | undefined;
let cleanupApp: (() => void) | undefined;

afterEach(() => {
  cleanupApp?.();
  cleanupApp = undefined;
  root?.remove();
  root = undefined;
});

describe("@fluent-ui-sdk/vue ProgressBar", () => {
  it("renders determinate and indeterminate Fluent ProgressBars", () => {
    root = document.createElement("div");
    document.body.append(root);

    const app = createApp({
      render: () =>
        h("div", [
          h(ProgressBar, {
            value: 0.5,
            max: 1,
            shape: "square",
            thickness: "large",
            color: "success",
            "aria-label": "Upload progress",
          }),
          h(ProgressBar, { "aria-label": "Loading" }),
        ]),
    });
    app.mount(root);
    cleanupApp = () => app.unmount();

    const bars = root.querySelectorAll('[data-fluent="progress-bar"]');
    const first = asInstance(bars[0], HTMLElement);
    expect(first.getAttribute("role")).toBe("progressbar");
    expect(first.getAttribute("aria-valuenow")).toBe("0.5");
    expect(first.dataset["shape"]).toBe("square");
    expect(first.dataset["thickness"]).toBe("large");
    expect(first.dataset["color"]).toBe("success");

    const second = asInstance(bars[1], HTMLElement);
    expect(second.hasAttribute("data-indeterminate")).toBe(true);
  });
});
