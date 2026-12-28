import { afterEach, describe, expect, it } from "vitest";
import { createApp, h, nextTick } from "vue";
import { Spinner, SpinnerLabel, SpinnerTrack } from "./index.js";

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

describe("@fluent-ui-sdk/vue Spinner", () => {
  it("renders Fluent Spinner with progressbar role, linked label, and variants", async () => {
    root = document.createElement("div");
    document.body.append(root);

    const app = createApp({
      render: () =>
        h(Spinner, { appearance: "inverted", size: "large", labelPosition: "below" }, () => [
          h(SpinnerTrack),
          h(SpinnerLabel, () => "Loading data"),
        ]),
    });
    app.mount(root);
    cleanupApp = () => app.unmount();
    await nextTick();

    const spinnerEl = root.querySelector('[data-fluent="spinner"]') as HTMLElement;
    expect(spinnerEl.getAttribute("role")).toBe("progressbar");
    const labelEl = spinnerEl.querySelector('[data-fluent="spinner-label"]') as HTMLElement;
    expect(spinnerEl.getAttribute("aria-labelledby")).toBe(labelEl.id);
    expect(spinnerEl.dataset.appearance).toBe("inverted");
    expect(spinnerEl.dataset.size).toBe("large");
    expect(spinnerEl.dataset.labelPosition).toBe("below");
  });
});
