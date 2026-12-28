import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import {
  applyFluentMenuCheckboxItem,
  applyFluentMenuContent,
  applyFluentMenuGroup,
  applyFluentMenuGroupLabel,
  applyFluentMenuItem,
  applyFluentMenuSeparator,
} from "./index.js";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}
if (typeof Element.prototype.scrollIntoView !== "function") {
  Element.prototype.scrollIntoView = () => {};
}

let container: HTMLDivElement | null = null;

afterEach(() => {
  container?.remove();
  container = null;
});

describe("Web Components Menu", () => {
  it("opens, applies Fluent attributes, selects items, and supports agent press", async () => {
    container = document.createElement("div");
    container.innerHTML = `
      <ui-menu>
        <ui-menu-trigger><button type="button">File</button></ui-menu-trigger>
        <ui-menu-content>
          <ui-menu-group>
            <ui-menu-group-label>Document</ui-menu-group-label>
            <ui-menu-item value="new">New file</ui-menu-item>
          </ui-menu-group>
          <ui-menu-separator></ui-menu-separator>
          <ui-menu-checkbox-item value="autosave">Auto save</ui-menu-checkbox-item>
        </ui-menu-content>
      </ui-menu>
    `;
    document.body.appendChild(container);
    await Promise.resolve();

    const trigger = must(container.querySelector<HTMLButtonElement>(
      "ui-menu-trigger button",
    ));
    const content = must(document.querySelector<HTMLElement>("ui-menu-content"));
    const group = must(content.querySelector<HTMLElement>("ui-menu-group"));
    const label = must(content.querySelector<HTMLElement>("ui-menu-group-label"));
    const item = must(content.querySelector<HTMLElement>("ui-menu-item"));
    const sep = must(content.querySelector<HTMLElement>("ui-menu-separator"));
    const cb = must(content.querySelector<HTMLElement>("ui-menu-checkbox-item"));

    applyFluentMenuContent(content);
    applyFluentMenuGroup(group);
    applyFluentMenuGroupLabel(label);
    applyFluentMenuItem(item);
    applyFluentMenuSeparator(sep);
    applyFluentMenuCheckboxItem(cb);

    trigger.click();
    await Promise.resolve();

    expect(content.getAttribute("role")).toBe("menu");
    expect(content.getAttribute("data-fluent")).toBe("menu-content");
    expect(content.hasAttribute("data-open")).toBe(true);

    item.click();
    await Promise.resolve();
    expect(content.hasAttribute("data-open")).toBe(false);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "File", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    expect(content.hasAttribute("data-open")).toBe(true);

    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
    await Promise.resolve();
    expect(content.hasAttribute("data-open")).toBe(false);
  });
});
