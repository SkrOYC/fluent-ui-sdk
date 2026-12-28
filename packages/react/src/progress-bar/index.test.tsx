import {
  FluentProvider,
  ProgressBar as UpstreamProgressBar,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProgressBar } from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react ProgressBar", () => {
  it("matches upstream ProgressBar role and aria-valuenow and supports indeterminate state", () => {
    const { container } = render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamProgressBar value={0.5} max={1} aria-label="Upload progress" />
        </FluentProvider>
        <ProgressBar
          value={0.5}
          max={1}
          shape="square"
          thickness="large"
          color="success"
          aria-label="Upload progress"
        />
        <ProgressBar aria-label="Loading" />
      </div>,
    );

    const bars = screen.getAllByRole("progressbar", { name: "Upload progress" });
    expect(bars.length).toBe(2);
    for (const bar of bars) {
      expect(bar.getAttribute("aria-valuenow")).toBe("0.5");
      expect(bar.getAttribute("aria-valuemax")).toBe("1");
    }

    const fluentBars = container.querySelectorAll('[data-fluent="progress-bar"]');
    expect(fluentBars.length).toBe(2);
    const detBar = asInstance(fluentBars[0], HTMLElement);
    expect(detBar.dataset["shape"]).toBe("square");
    expect(detBar.dataset["thickness"]).toBe("large");
    expect(detBar.dataset["color"]).toBe("success");
    expect(detBar.hasAttribute("data-progressing")).toBe(true);

    const indBar = asInstance(fluentBars[1], HTMLElement);
    expect(indBar.hasAttribute("data-indeterminate")).toBe(true);
  });
});
