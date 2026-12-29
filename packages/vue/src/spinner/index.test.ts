import { afterEach, describe, expect, it } from "vitest";
import { createApp, h, nextTick, ref } from "vue";
import {
  Spinner,
  SpinnerLabel,
  SpinnerTrack,
  type SpinnerAppearance,
  type SpinnerSize,
} from "./index.js";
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

describe("@fluent-ui-sdk/vue Spinner", () => {
  it("renders Fluent Spinner with progressbar role, linked label, and reactive variants", async () => {
    root = document.createElement("div");
    document.body.append(root);

    const appearance = ref<SpinnerAppearance>("inverted");
    const size = ref<SpinnerSize>("large");

    const app = createApp({
      render: () =>
        h(
          Spinner,
          { appearance: appearance.value, size: size.value, labelPosition: "below" },
          () => [h(SpinnerTrack), h(SpinnerLabel, () => "Loading data")],
        ),
    });
    app.mount(root);
    cleanupApp = () => app.unmount();
    await nextTick();

    const spinnerEl = asInstance(root.querySelector('[data-fluent="spinner"]'), HTMLElement);
    expect(spinnerEl.getAttribute("role")).toBe("progressbar");
    const labelEl = asInstance(
      spinnerEl.querySelector('[data-fluent="spinner-label"]'),
      HTMLElement,
    );
    expect(spinnerEl.getAttribute("aria-labelledby")).toBe(labelEl.id);
    expect(spinnerEl.dataset["appearance"]).toBe("inverted");
    expect(spinnerEl.dataset["size"]).toBe("large");
    expect(spinnerEl.dataset["labelPosition"]).toBe("below");

    appearance.value = "primary";
    size.value = "small";
    await nextTick();
    expect(spinnerEl.dataset["appearance"]).toBe("primary");
    expect(spinnerEl.dataset["size"]).toBe("small");
  });
});
