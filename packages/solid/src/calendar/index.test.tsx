import { createAgent } from "@ui-sdk/core/agent";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
import { afterEach, describe, expect, it } from "vitest";
import { Calendar } from "./index.js";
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

describe("@fluent-ui-sdk/solid/calendar", () => {
  it("renders Fluent calendar attributes and selects a date via agent", async () => {
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => <Calendar aria-label="Booking date" defaultMonth="2026-10" defaultValue="2026-10-10" />,
      container,
    );
    flush();

    const root = asInstance(container.querySelector('[data-fluent="calendar"]'), HTMLElement);
    expect(root).not.toBeNull();
    expect(root.querySelector('[data-value="2026-10-10"][data-selected]')).not.toBeNull();

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Booking date", action: "setValue", args: ["2026-10-15"] }],
    });
    flush();
    expect(res.ok).toBe(true);
    expect(root.querySelector('[data-value="2026-10-15"][data-selected]')).not.toBeNull();
  });
});
