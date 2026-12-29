import { createAgent } from "@ui-sdk/core/agent";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
import { afterEach, describe, expect, it } from "vitest";
import { DatePicker } from "./index.js";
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

describe("@fluent-ui-sdk/solid/date-picker", () => {
  it("renders Fluent date-picker attributes and updates date via agent", async () => {
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <DatePicker
          aria-label="Start date"
          appearance="filled-darker"
          size="large"
          name="start"
          defaultValue="2026-10-10"
        />
      ),
      container,
    );
    flush();

    const root = asInstance(container.querySelector('[data-fluent="date-picker"]'), HTMLElement);
    expect(root.getAttribute("data-appearance")).toBe("filled-darker");
    expect(root.getAttribute("data-size")).toBe("large");

    const hidden = asInstance(
      root.querySelector('input[type="hidden"][name="start"]'),
      HTMLInputElement,
    );
    expect(hidden.value).toBe("2026-10-10");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Start date", action: "setValue", args: ["2026-10-20"] }],
    });
    flush();
    expect(res.ok).toBe(true);
    expect(hidden.value).toBe("2026-10-20");
  });
});
