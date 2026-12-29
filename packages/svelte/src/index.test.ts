import { cleanup, render, screen } from "@testing-library/svelte";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createAgent } from "./agent/index.js";
import TestFixture from "../test/TestFixture.svelte";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte", () => {
  it("renders Fluent Button, ToggleButton, and MessageBar with variants, interactions, and agent support", async () => {
    const agent = createAgent();
    const onSave = vi.fn<(...args: unknown[]) => void>();
    render(TestFixture, { props: { onSave } });

    const button = screen.getByRole("button", { name: "Save document" });
    expect(button.getAttribute("data-fluent")).toBe("button");
    expect(button.getAttribute("data-appearance")).toBe("primary");
    expect(button.getAttribute("data-size")).toBe("large");
    expect(button.getAttribute("data-shape")).toBe("circular");

    const toggle = screen.getByRole("button", { name: "Mute audio" });
    expect(toggle.getAttribute("data-fluent")).toBe("toggle-button");
    expect(toggle.getAttribute("data-appearance")).toBe("subtle");
    expect(toggle.getAttribute("data-size")).toBe("small");
    expect(toggle.getAttribute("aria-pressed")).toBe("false");

    const user = userEvent.setup();
    await user.click(button);
    expect(onSave).toHaveBeenCalledTimes(1);

    await user.click(toggle);
    expect(toggle.getAttribute("aria-pressed")).toBe("true");

    const alert = screen.getByRole("alert");
    expect(alert.getAttribute("data-intent")).toBe("warning");

    const snapshot = agent
      .snapshot()
      .filter(
        (entry) => !entry.offPage && entry.component !== "more" && entry.component !== "closed",
      );
    const labels = snapshot.map((entry) => entry.label);
    expect(labels).toContain("Save document");
    expect(labels).toContain("Mute audio");
    expect(labels).toContain("Storage warning");

    const toggleResult = await agent.act({
      steps: [{ ref: "Mute audio", action: "toggle" }],
    });
    expect(toggleResult.ok, toggleResult.error?.message).toBe(true);
    expect(toggle.getAttribute("aria-pressed")).toBe("false");

    const dismissResult = await agent.act({
      steps: [{ ref: "Storage warning", action: "dismiss" }],
    });
    expect(dismissResult.ok, dismissResult.error?.message).toBe(true);
    expect(alert.hasAttribute("data-dismissed")).toBe(true);
  });
});
