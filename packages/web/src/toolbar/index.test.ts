import { describe, expect, it, afterEach, vi } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import { defineFluentToolbarElements } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("Fluent Web Toolbar", () => {
  it("registers ui-toolbar elements with Fluent attributes and supports agent press", async () => {
    defineFluentToolbarElements();
    const onBold = vi.fn<(...args: unknown[]) => void>();

    document.body.innerHTML = `
      <ui-toolbar data-fluent="toolbar" data-size="small" aria-label="Formatting" class="fluent-toolbar">
        <ui-toolbar-group data-fluent="toolbar-group" aria-label="Text styles" class="fluent-toolbar-group">
          <ui-toolbar-button>
            <button id="bold" type="button" data-fluent="toolbar-button" data-appearance="primary" class="fluent-toolbar-button">Bold</button>
          </ui-toolbar-button>
          <ui-toolbar-button>
            <button type="button" data-fluent="toolbar-button" class="fluent-toolbar-button">Italic</button>
          </ui-toolbar-button>
        </ui-toolbar-group>
        <ui-toolbar-separator data-fluent="toolbar-divider" class="fluent-toolbar-divider"></ui-toolbar-separator>
        <ui-toolbar-button>
          <button type="button" data-fluent="toolbar-button" class="fluent-toolbar-button">Underline</button>
        </ui-toolbar-button>
      </ui-toolbar>
    `;
    await Promise.resolve();

    const toolbar = asInstance(document.querySelector("ui-toolbar"), HTMLElement);
    expect(toolbar.getAttribute("role")).toBe("toolbar");
    expect(toolbar.getAttribute("data-fluent")).toBe("toolbar");
    expect(toolbar.getAttribute("data-size")).toBe("small");

    const boldBtn = asInstance(document.getElementById("bold"), HTMLButtonElement);
    boldBtn.addEventListener("click", onBold);
    boldBtn.click();
    expect(onBold).toHaveBeenCalledTimes(1);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Bold", action: "press" }],
    });
    expect(res.ok).toBe(true);
    expect(onBold).toHaveBeenCalledTimes(2);
  });
});
