import {
  Divider as UpstreamDivider,
  FluentProvider,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Divider } from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react Divider", () => {
  it("renders horizontal and vertical Fluent Dividers matching upstream separator semantics", () => {
    const { container } = render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamDivider vertical appearance="brand">
            Section
          </UpstreamDivider>
        </FluentProvider>
        <Divider vertical appearance="brand" alignContent="start" inset>
          Section
        </Divider>
      </div>,
    );

    const separators = screen.getAllByRole("separator");
    expect(separators.length).toBe(2);
    for (const sep of separators) {
      expect(sep.getAttribute("aria-orientation")).toBe("vertical");
    }

    const dividerEl = asInstance(container.querySelector('[data-fluent="divider"]'), HTMLElement);
    expect(dividerEl.dataset["appearance"]).toBe("brand");
    expect(dividerEl.dataset["alignContent"]).toBe("start");
    expect(dividerEl.dataset["inset"]).toBe("true");
    expect(dividerEl.textContent).toContain("Section");
  });
});
