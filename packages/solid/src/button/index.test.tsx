import { render } from "@solidjs/web";
import { within } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createAgent } from "../agent/index.js";
import { Button } from "./index.js";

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

describe("@fluent-ui-sdk/solid Button", () => {
  it("renders Fluent variants, handles clicks, and exposes agent actions", async () => {
    const agent = createAgent();
    const onSave = vi.fn<(...args: unknown[]) => void>();
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <Button appearance="primary" size="large" shape="circular" onClick={onSave}>
          Save document
        </Button>
      ),
      container,
    );

    const screen = within(container);
    const button = screen.getByRole("button", { name: "Save document" });
    expect(button.getAttribute("data-fluent")).toBe("button");
    expect(button.getAttribute("data-appearance")).toBe("primary");
    expect(button.getAttribute("data-size")).toBe("large");
    expect(button.getAttribute("data-shape")).toBe("circular");

    const user = userEvent.setup();
    await user.click(button);
    expect(onSave).toHaveBeenCalledTimes(1);

    const result = await agent.act({
      steps: [{ ref: "Save document", action: "press" }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(onSave).toHaveBeenCalledTimes(2);
  });
});
