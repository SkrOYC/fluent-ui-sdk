import { createAgent } from "@ui-sdk/core/agent";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
import { afterEach, describe, expect, it } from "vitest";
import { TimePicker } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

let dispose: (() => void) | undefined;
let container: HTMLDivElement | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/solid/time-picker", () => {
  it("renders Fluent time-picker attributes and updates time via agent", async () => {
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <TimePicker
          aria-label="Meeting time"
          appearance="filled-darker"
          size="large"
          name="meeting"
          defaultValue="09:30"
        />
      ),
      container,
    );
    flush();

    const root = asInstance(container.querySelector('[data-fluent="time-picker"]'), HTMLElement);
    expect(root.getAttribute("data-appearance")).toBe("filled-darker");
    expect(root.getAttribute("data-size")).toBe("large");

    const hidden = asInstance(
      root.querySelector('input[type="hidden"][name="meeting"]'),
      HTMLInputElement,
    );
    expect(hidden.value).toBe("09:30");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Meeting time", action: "setValue", args: ["14:45"] }],
    });
    flush();
    expect(res.ok).toBe(true);
    expect(hidden.value).toBe("14:45");
  });
});
