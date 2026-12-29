import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
import { ProgressBar } from "./index.js";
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

describe("@fluent-ui-sdk/solid ProgressBar", () => {
  it("renders determinate and indeterminate Fluent ProgressBars", () => {
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <div>
          <ProgressBar
            value={0.5}
            max={1}
            shape="square"
            thickness="large"
            color="success"
            aria-label="Upload progress"
          />
          <ProgressBar aria-label="Loading" />
        </div>
      ),
      container,
    );

    const bars = container.querySelectorAll('[data-fluent="progress-bar"]');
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
