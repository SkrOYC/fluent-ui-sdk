import {
  Checkbox as UpstreamFluentCheckbox,
  FluentProvider,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { Checkbox, CheckboxIndicator } from "./index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react Checkbox", () => {
  it("matches upstream Fluent UI v9 Checkbox role and supports agent toggle", async () => {
    const agent = createAgent();
    render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamFluentCheckbox label="Upstream terms" />
        </FluentProvider>
        <Checkbox shape="circular" size="large" aria-label="Accept terms">
          <CheckboxIndicator>✓</CheckboxIndicator>
        </Checkbox>
      </div>,
    );

    const upstream = screen.getByRole("checkbox", { name: "Upstream terms" });
    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });

    expect(upstream.getAttribute("type")).toBe("checkbox");
    expect(checkbox.getAttribute("data-fluent")).toBe("checkbox");
    expect(checkbox.getAttribute("data-shape")).toBe("circular");
    expect(checkbox.getAttribute("data-size")).toBe("large");
    expect(checkbox.getAttribute("aria-checked")).toBe("false");

    const user = userEvent.setup();
    await user.click(checkbox);
    expect(checkbox.getAttribute("aria-checked")).toBe("true");

    const toggleResult = await agent.act({
      steps: [{ ref: "Accept terms", action: "toggle" }],
    });
    expect(toggleResult.ok, toggleResult.error?.message).toBe(true);
    expect(checkbox.getAttribute("aria-checked")).toBe("false");
  });
});
