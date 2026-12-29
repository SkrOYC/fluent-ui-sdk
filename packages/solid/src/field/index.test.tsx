import { render } from "@solidjs/web";
import { within } from "@testing-library/dom";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { Input } from "../input/index.js";
import { Field, FieldDescription, FieldError, FieldLabel } from "./index.js";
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

describe("@fluent-ui-sdk/solid Field", () => {
  it("associates FieldLabel with Input, applies Fluent variants, and supports agent fill", async () => {
    const agent = createAgent();
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <Field orientation="horizontal" size="large" validationState="success">
          <FieldLabel>Work email</FieldLabel>
          <Input />
          <FieldDescription>Verified domain</FieldDescription>
          <FieldError>Required</FieldError>
        </Field>
      ),
      container,
    );

    const screen = within(container);
    const input = asInstance(screen.getByRole("textbox", { name: "Work email" }), HTMLInputElement);
    const fieldEl = asInstance(input.closest('[data-fluent="field"]'), HTMLElement);

    expect(fieldEl.dataset["orientation"]).toBe("horizontal");
    expect(fieldEl.dataset["size"]).toBe("large");
    expect(fieldEl.dataset["validationState"]).toBe("success");

    const result = await agent.act({
      steps: [{ ref: "Work email", action: "setValue", args: ["ada@contoso.com"] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(input.value).toBe("ada@contoso.com");
  });
});
