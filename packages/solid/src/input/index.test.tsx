import { render } from "@solidjs/web";
import { within } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { Input } from "./index.js";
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

describe("@fluent-ui-sdk/solid Input", () => {
  it("renders Fluent Input variants, typing, and agent fill", async () => {
    const agent = createAgent();
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => <Input appearance="filled-lighter" size="large" aria-label="Project name" />,
      container,
    );

    const screen = within(container);
    const input = asInstance(
      screen.getByRole("textbox", {
        name: "Project name",
      }),
      HTMLInputElement,
    );
    expect(input.getAttribute("data-fluent")).toBe("input");
    expect(input.getAttribute("data-appearance")).toBe("filled-lighter");
    expect(input.getAttribute("data-size")).toBe("large");

    const user = userEvent.setup();
    await user.type(input, "Solid");
    expect(input.value).toBe("Solid");

    const fillResult = await agent.act({
      steps: [{ ref: "Project name", action: "setValue", args: ["Fluent Solid"] }],
    });
    expect(fillResult.ok, fillResult.error?.message).toBe(true);
    expect(input.value).toBe("Fluent Solid");
  });
});
