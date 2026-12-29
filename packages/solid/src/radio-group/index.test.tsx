import { render } from "@solidjs/web";
import { within } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { Radio, RadioGroup, RadioIndicator } from "./index.js";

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

describe("@fluent-ui-sdk/solid RadioGroup", () => {
  it("renders Fluent variants, handles click selection, and responds to agent select", async () => {
    const agent = createAgent();
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <RadioGroup aria-label="Theme" layout="horizontal-stacked" defaultValue="light">
          <Radio value="light" aria-label="Light">
            <RadioIndicator />
          </Radio>
          <Radio value="dark" aria-label="Dark">
            <RadioIndicator />
          </Radio>
        </RadioGroup>
      ),
      container,
    );

    const screen = within(container);
    const group = screen.getByRole("radiogroup", { name: "Theme" });
    const light = screen.getByRole("radio", { name: "Light" });
    const dark = screen.getByRole("radio", { name: "Dark" });

    expect(group.dataset["fluent"]).toBe("radio-group");
    expect(group.dataset["layout"]).toBe("horizontal-stacked");
    expect(light.getAttribute("aria-checked")).toBe("true");

    const user = userEvent.setup();
    await user.click(dark);
    expect(dark.getAttribute("aria-checked")).toBe("true");

    const result = await agent.act({
      steps: [{ ref: "Theme", action: "setValue", args: ["light"] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(light.getAttribute("aria-checked")).toBe("true");
  });
});
