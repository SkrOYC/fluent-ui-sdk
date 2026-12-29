import {
  Input as UpstreamFluentInput,
  FluentProvider,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { Input } from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react Input", () => {
  it("matches upstream Fluent UI v9 Input semantics and supports agent fill", async () => {
    const agent = createAgent();
    render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamFluentInput appearance="underline" aria-label="Upstream email" />
        </FluentProvider>
        <Input appearance="underline" size="large" aria-label="Project name" />
      </div>,
    );

    const upstream = screen.getByRole("textbox", { name: "Upstream email" });
    const input = asInstance(
      screen.getByRole("textbox", {
        name: "Project name",
      }),
      HTMLInputElement,
    );

    expect(input.tagName).toBe(upstream.tagName);
    expect(input.getAttribute("data-fluent")).toBe("input");
    expect(input.getAttribute("data-appearance")).toBe("underline");
    expect(input.getAttribute("data-size")).toBe("large");

    const user = userEvent.setup();
    await user.type(input, "Fluent");
    expect(input.value).toBe("Fluent");

    const fillResult = await agent.act({
      steps: [{ ref: "Project name", action: "setValue", args: ["Fluent UI SDK"] }],
    });
    expect(fillResult.ok, fillResult.error?.message).toBe(true);
    expect(input.value).toBe("Fluent UI SDK");
  });
});
