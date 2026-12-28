import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
import { Spinner, SpinnerLabel, SpinnerTrack } from "./index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

let dispose: (() => void) | undefined;
let container: HTMLDivElement | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/solid Spinner", () => {
  it("renders Fluent Spinner with progressbar role, linked label, and variants", () => {
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <Spinner appearance="inverted" size="large" labelPosition="below">
          <SpinnerTrack />
          <SpinnerLabel>Loading data</SpinnerLabel>
        </Spinner>
      ),
      container,
    );

    const spinnerEl = container.querySelector('[data-fluent="spinner"]') as HTMLElement;
    expect(spinnerEl.getAttribute("role")).toBe("progressbar");
    const labelEl = spinnerEl.querySelector('[data-fluent="spinner-label"]') as HTMLElement;
    expect(spinnerEl.getAttribute("aria-labelledby")).toBe(labelEl.id);
    expect(spinnerEl.dataset.appearance).toBe("inverted");
    expect(spinnerEl.dataset.size).toBe("large");
    expect(spinnerEl.dataset.labelPosition).toBe("below");
  });
});
