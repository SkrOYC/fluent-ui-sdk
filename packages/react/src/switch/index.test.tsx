import {
  Switch as UpstreamFluentSwitch,
  FluentProvider,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { Switch, SwitchThumb } from "./index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react Switch", () => {
  it("matches upstream Fluent UI v9 Switch role and supports agent toggle", async () => {
    const agent = createAgent();
    render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamFluentSwitch label="Upstream alerts" />
        </FluentProvider>
        <Switch labelPosition="before" aria-label="Dark mode">
          <SwitchThumb />
        </Switch>
      </div>,
    );

    const upstream = screen.getByRole("switch", { name: "Upstream alerts" });
    const sw = screen.getByRole("switch", { name: "Dark mode" });

    expect(upstream.getAttribute("role")).toBe("switch");
    expect(sw.getAttribute("data-fluent")).toBe("switch");
    expect(sw.getAttribute("data-label-position")).toBe("before");
    expect(sw.getAttribute("aria-checked")).toBe("false");

    const user = userEvent.setup();
    await user.click(sw);
    expect(sw.getAttribute("aria-checked")).toBe("true");

    const toggleResult = await agent.act({
      steps: [{ ref: "Dark mode", action: "toggle" }],
    });
    expect(toggleResult.ok, toggleResult.error?.message).toBe(true);
    expect(sw.getAttribute("aria-checked")).toBe("false");
  });
});
