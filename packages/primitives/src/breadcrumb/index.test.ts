import { createAgent } from "@ui-sdk/core/agent";
import { checkServer, mount, partAttrs } from "@ui-sdk/core/testing";
import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { breadcrumb, type BreadcrumbFocusMode, type BreadcrumbSize } from "./index.js";

globalThis.__UI_SDK_STRICT__ = true;

const MARKUP = `
  <root>
    <list>
      <item><button>Home</button></item>
      <divider>/</divider>
      <item><button current="true">Settings</button></item>
    </list>
  </root>
`;

describe("breadcrumb primitive", () => {
  it("applies default Fluent Breadcrumb attributes and ARIA semantics", () => {
    const view = mount(breadcrumb, {}, MARKUP);
    try {
      expect(view.root.getAttribute("data-fluent")).toBe("breadcrumb");
      expect(view.root.getAttribute("aria-label")).toBe("Breadcrumb");
      expect(view.root.getAttribute("data-size")).toBe("medium");
      expect(view.root.getAttribute("data-focus-mode")).toBe("tab");
      expect(view.part("list")?.getAttribute("data-fluent")).toBe("breadcrumb-list");
      expect(view.part("divider")?.getAttribute("aria-hidden")).toBe("true");
    } finally {
      view.unmount();
    }
  });

  it("reactively updates options via sync", () => {
    const inst = breadcrumb({ id: "breadcrumb-test" });
    try {
      inst.setOptions({ id: "breadcrumb-test", size: "large", focusMode: "arrow", label: "Path" });
      const attrs = partAttrs(inst.part("root"));
      expect(attrs["data-size"]).toBe("large");
      expect(attrs["data-focus-mode"]).toBe("arrow");
      expect(attrs["aria-label"]).toBe("Path");
    } finally {
      inst.destroy();
    }
  });

  it("renders cleanly on the server", () => {
    const html = checkServer(
      breadcrumb,
      { size: "small", focusMode: "arrow", label: "Navigation" },
      MARKUP,
    );
    expect(html).toContain('data-size="small"');
    expect(html).toContain('data-focus-mode="arrow"');
    expect(html).toContain('aria-label="Navigation"');
  });

  it("reflects all size and focusMode combinations faithfully into DOM attributes", async () => {
    const sizes: BreadcrumbSize[] = ["small", "medium", "large"];
    const focusModes: BreadcrumbFocusMode[] = ["tab", "arrow"];

    await fc.assert(
      fc.property(fc.constantFrom(...sizes), fc.constantFrom(...focusModes), (size, focusMode) => {
        const view = mount(breadcrumb, { size, focusMode }, MARKUP);
        try {
          expect(view.root.getAttribute("data-size")).toBe(size);
          expect(view.root.getAttribute("data-focus-mode")).toBe(focusMode);
        } finally {
          view.unmount();
        }
      }),
    );
  });

  it("exposes read-only agent visibility metadata without throwing", () => {
    const view = mount(breadcrumb, {}, MARKUP);
    try {
      const agent = createAgent();
      const snapshot = agent.snapshot();
      expect(Array.isArray(snapshot)).toBe(true);
    } finally {
      view.unmount();
    }
  });

  it("moves focus with ArrowRight/ArrowLeft/Home/End when focusMode is arrow (LTR and RTL)", () => {
    const multiMarkup = `
      <root>
        <list>
          <item><button>Home</button></item>
          <divider>/</divider>
          <item><button>Docs</button></item>
          <divider>/</divider>
          <item><button current="true">API</button></item>
        </list>
      </root>
    `;
    const view = mount(breadcrumb, { focusMode: "arrow" }, multiMarkup);
    try {
      const buttons = Array.from(
        view.root.querySelectorAll<HTMLElement>('[data-fluent="breadcrumb-button"]'),
      );
      buttons[0]?.focus();
      view.root.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
      expect(document.activeElement).toBe(buttons[1]);
      view.root.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
      expect(document.activeElement).toBe(buttons[2]);
      view.root.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
      expect(document.activeElement).toBe(buttons[0]);

      view.root.setAttribute("dir", "rtl");
      view.root.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
      expect(document.activeElement).toBe(buttons[1]);
    } finally {
      view.unmount();
    }
  });
});
