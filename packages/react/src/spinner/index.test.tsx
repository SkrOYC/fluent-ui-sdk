import {
  FluentProvider,
  Spinner as UpstreamSpinner,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Spinner, SpinnerLabel, SpinnerTrack } from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react Spinner", () => {
  it("matches upstream Spinner progressbar role, links label, and updates props reactively", () => {
    const { container, rerender } = render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamSpinner label="Loading data" size="large" />
        </FluentProvider>
        <Spinner appearance="inverted" size="large" labelPosition="below">
          <SpinnerTrack />
          <SpinnerLabel>Loading data</SpinnerLabel>
        </Spinner>
      </div>,
    );

    const spinners = screen.getAllByRole("progressbar", { name: "Loading data" });
    expect(spinners.length).toBe(2);

    const spinnerEl = asInstance(container.querySelector('[data-fluent="spinner"]'), HTMLElement);
    expect(spinnerEl.dataset["appearance"]).toBe("inverted");
    expect(spinnerEl.dataset["size"]).toBe("large");
    expect(spinnerEl.dataset["labelPosition"]).toBe("below");
    expect(
      spinnerEl.querySelector('[data-fluent="spinner-track"]')?.getAttribute("aria-hidden"),
    ).toBe("true");

    rerender(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamSpinner label="Loading data" size="small" />
        </FluentProvider>
        <Spinner appearance="primary" size="small" labelPosition="before">
          <SpinnerTrack />
          <SpinnerLabel>Loading data</SpinnerLabel>
        </Spinner>
      </div>,
    );

    expect(spinnerEl.dataset["appearance"]).toBe("primary");
    expect(spinnerEl.dataset["size"]).toBe("small");
    expect(spinnerEl.dataset["labelPosition"]).toBe("before");
  });

  it("omits aria-labelledby when rendered without SpinnerLabel", () => {
    const { container } = render(
      <Spinner aria-label="Loading">
        <SpinnerTrack />
      </Spinner>,
    );
    const spinnerEl = asInstance(container.querySelector('[data-fluent="spinner"]'), HTMLElement);
    expect(spinnerEl.getAttribute("role")).toBe("progressbar");
    expect(spinnerEl.getAttribute("aria-labelledby")).toBeNull();
  });
});
