import {
  Field as UpstreamField,
  FluentProvider,
  Input as UpstreamInput,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { Input } from "../input/index.js";
import { Field, FieldDescription, FieldError, FieldLabel } from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react Field", () => {
  it("associates FieldLabel and FieldDescription with Input, matches upstream invalid semantics, and supports agent fill", async () => {
    const agent = createAgent();
    render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamField
            label="Upstream email"
            validationState="error"
            validationMessage="Required"
          >
            <UpstreamInput />
          </UpstreamField>
        </FluentProvider>
        <Field orientation="horizontal" size="large" validationState="error" invalid>
          <FieldLabel>Work email</FieldLabel>
          <Input />
          <FieldDescription>Use your company address</FieldDescription>
          <FieldError>Email is required</FieldError>
        </Field>
      </div>,
    );

    const upstreamInput = screen.getByRole("textbox", { name: "Upstream email" });
    const input = asInstance(screen.getByRole("textbox", { name: "Work email" }), HTMLInputElement);
    const fieldEl = asInstance(input.closest('[data-fluent="field"]'), HTMLElement);

    expect(fieldEl.dataset["orientation"]).toBe("horizontal");
    expect(fieldEl.dataset["size"]).toBe("large");
    expect(fieldEl.dataset["validationState"]).toBe("error");
    expect(input.getAttribute("aria-invalid")).toBe(upstreamInput.getAttribute("aria-invalid"));
    expect(input.getAttribute("aria-describedby")).toBeTruthy();

    const result = await agent.act({
      steps: [{ ref: "Work email", action: "setValue", args: ["ada@contoso.com"] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(input.value).toBe("ada@contoso.com");
  });
});
