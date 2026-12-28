import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import "./index.js";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let container: HTMLDivElement | null = null;

afterEach(() => {
  container?.remove();
  container = null;
});

describe("Web Overflow", () => {
  it("registers fluent-overflow custom elements, tracks overflow state, and responds to agent actions", async () => {
    container = document.createElement("div");
    container.innerHTML = `
      <fluent-overflow label="Actions overflow" default-overflowing-ids="export">
        <fluent-overflow-item value="copy" priority="1">Copy</fluent-overflow-item>
        <fluent-overflow-item value="export" priority="2">Export</fluent-overflow-item>
        <fluent-overflow-divider value="div-1" group-id="primary"></fluent-overflow-divider>
        <fluent-overflow-item value="save" pinned>Save</fluent-overflow-item>
        <fluent-overflow-menu-trigger>More</fluent-overflow-menu-trigger>
      </fluent-overflow>
    `;
    document.body.appendChild(container);
    await Promise.resolve();

    const root = must(container.querySelector<HTMLElement>("fluent-overflow"));
    expect(root.getAttribute("data-fluent")).toBe("overflow");
    expect(root.getAttribute("data-overflow-count")).toBe("1");

    const items = root.querySelectorAll<HTMLElement>("fluent-overflow-item");
    expect(items[1]?.hasAttribute("hidden")).toBe(true);

    const trigger = must(root.querySelector<HTMLElement>(
      "fluent-overflow-menu-trigger",
    ));
    expect(trigger.hasAttribute("hidden")).toBe(false);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Actions overflow", action: "reset" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    await Promise.resolve();
    expect(items[1]?.hasAttribute("hidden")).toBe(false);
    expect(trigger.hasAttribute("hidden")).toBe(true);
  });
});
