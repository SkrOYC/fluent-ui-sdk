import {
  FluentProvider,
  Radio as UpstreamRadio,
  RadioGroup as UpstreamRadioGroup,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { Radio, RadioGroup, RadioIndicator } from "./index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react RadioGroup", () => {
  it("matches upstream Fluent UI v9 RadioGroup role, handles selection, and supports agent select", async () => {
    const agent = createAgent();
    render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamRadioGroup aria-label="Upstream fruit" defaultValue="apple">
            <UpstreamRadio value="apple" label="Apple" />
            <UpstreamRadio value="pear" label="Pear" />
          </UpstreamRadioGroup>
        </FluentProvider>
        <RadioGroup aria-label="Theme" layout="horizontal" defaultValue="light">
          <Radio value="light" aria-label="Light">
            <RadioIndicator />
          </Radio>
          <Radio value="dark" aria-label="Dark">
            <RadioIndicator />
          </Radio>
        </RadioGroup>
      </div>,
    );

    const upstreamGroup = screen.getByRole("radiogroup", { name: "Upstream fruit" });
    const group = screen.getByRole("radiogroup", { name: "Theme" });
    expect(group.getAttribute("role")).toBe(upstreamGroup.getAttribute("role"));
    expect(group.dataset["fluent"]).toBe("radio-group");
    expect(group.dataset["layout"]).toBe("horizontal");

    const light = screen.getByRole("radio", { name: "Light" });
    const dark = screen.getByRole("radio", { name: "Dark" });
    expect(light.getAttribute("aria-checked")).toBe("true");
    expect(dark.getAttribute("aria-checked")).toBe("false");

    const user = userEvent.setup();
    await user.click(dark);
    expect(dark.getAttribute("aria-checked")).toBe("true");
    expect(light.getAttribute("aria-checked")).toBe("false");

    const result = await agent.act({
      steps: [{ ref: "Theme", action: "setValue", args: ["light"] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(light.getAttribute("aria-checked")).toBe("true");
  });
});
