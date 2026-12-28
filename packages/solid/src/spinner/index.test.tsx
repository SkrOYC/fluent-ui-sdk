import { createSignal, flush } from "solid-js";
import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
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

let dispose: (() => void) | undefined;
let container: HTMLDivElement | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/solid Spinner", () => {
  it("renders Fluent Spinner with progressbar role, linked label, and reactive variants", () => {
    container = document.createElement("div");
    document.body.append(container);

    const [appearance, setAppearance] = createSignal<SpinnerAppearance>("inverted");
    const [size, setSize] = createSignal<SpinnerSize>("large");

    dispose = render(
      () => (
        <Spinner appearance={appearance()} size={size()} labelPosition="below">
          <SpinnerTrack />
          <SpinnerLabel>Loading data</SpinnerLabel>
        </Spinner>
      ),
      container,
    );

    const spinnerEl = asInstance(container.querySelector('[data-fluent="spinner"]'), HTMLElement);
    expect(spinnerEl.getAttribute("role")).toBe("progressbar");
    const labelEl = asInstance(
      spinnerEl.querySelector('[data-fluent="spinner-label"]'),
      HTMLElement,
    );
    expect(spinnerEl.getAttribute("aria-labelledby")).toBe(labelEl.id);
    expect(spinnerEl.dataset["appearance"]).toBe("inverted");
    expect(spinnerEl.dataset["size"]).toBe("large");
    expect(spinnerEl.dataset["labelPosition"]).toBe("below");

    setAppearance("primary");
    setSize("small");
    flush();
    expect(spinnerEl.dataset["appearance"]).toBe("primary");
    expect(spinnerEl.dataset["size"]).toBe("small");
  });
});
