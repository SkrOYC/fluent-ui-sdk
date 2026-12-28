import {
  FluentProvider,
  Spinner as UpstreamSpinner,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Spinner, SpinnerLabel, SpinnerTrack } from "./index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react Spinner", () => {
  it("matches upstream Spinner progressbar role and links label via aria-labelledby", () => {
    const { container } = render(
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

    const spinnerEl = container.querySelector('[data-fluent="spinner"]') as HTMLElement;
    expect(spinnerEl.dataset.appearance).toBe("inverted");
    expect(spinnerEl.dataset.size).toBe("large");
    expect(spinnerEl.dataset.labelPosition).toBe("below");
    expect(spinnerEl.querySelector('[data-fluent="spinner-track"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    );
  });
});
