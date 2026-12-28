import { render } from "@solidjs/web";
import { within } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { Switch, SwitchThumb } from "./index.js";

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

describe("@fluent-ui-sdk/solid Switch", () => {
  it("renders Fluent Switch variants, click toggle, and agent toggle", async () => {
    const agent = createAgent();
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <Switch labelPosition="above" aria-label="Dark mode">
          <SwitchThumb />
        </Switch>
      ),
      container,
    );

    const screen = within(container);
    const sw = screen.getByRole("switch", { name: "Dark mode" });
    expect(sw.getAttribute("data-fluent")).toBe("switch");
    expect(sw.getAttribute("data-label-position")).toBe("above");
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
