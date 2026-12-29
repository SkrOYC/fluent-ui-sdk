import { createAgent } from "@ui-sdk/core/agent";
import { checkServer, mount } from "@ui-sdk/core/testing";
import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { inlineDrawer, type InlineDrawerPosition, type InlineDrawerSize } from "./index.js";
import { must } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

const MARKUP = `
  <root>
    <trigger>Toggle panel</trigger>
    <content>
      <title>Settings</title>
      <description>Adjust your preferences</description>
      <close>Close</close>
    </content>
  </root>
`;

describe("inlineDrawer primitive", () => {
  it("opens, toggles, closes, and wires ARIA region labelling and controls", async () => {
    const view = mount(inlineDrawer, { position: "end", size: "medium", separator: true }, MARKUP);
    try {
      const trigger = must(view.part("trigger"));
      const content = must(view.part("content"));
      const title = must(view.part("title"));
      const description = must(view.part("description"));
      const closeBtn = must(view.part("close"));

      expect(view.state.open).toBe(false);
      expect(trigger.getAttribute("data-fluent")).toBe("drawer-trigger");
      expect(trigger.getAttribute("aria-expanded")).toBe("false");
      expect(trigger.getAttribute("aria-controls")).toBe(content.id);
      expect(content.getAttribute("role")).toBe("region");
      expect(content.getAttribute("data-type")).toBe("inline");
      expect(content.getAttribute("data-side")).toBe("end");
      expect(content.getAttribute("data-size")).toBe("medium");
      expect(content.getAttribute("data-separator")).toBe("true");
      expect(content.getAttribute("aria-labelledby")).toBe(title.id);
      expect(content.getAttribute("aria-describedby")).toBe(description.id);
      expect(content.hasAttribute("hidden")).toBe(true);

      await view.click(trigger);
      expect(view.state.open).toBe(true);
      expect(trigger.getAttribute("aria-expanded")).toBe("true");
      expect(content.hasAttribute("hidden")).toBe(false);

      await view.click(closeBtn);
      expect(view.state.open).toBe(false);
      expect(content.hasAttribute("hidden")).toBe(true);
    } finally {
      view.unmount();
    }
  });

  it("renders SSR ARIA attributes when labeled and described are set", () => {
    const html = checkServer(
      inlineDrawer,
      { defaultOpen: true, position: "top", size: "large", labeled: true, described: true },
      MARKUP,
    );
    expect(html).toContain('data-type="inline"');
    expect(html).toContain('data-side="top"');
    expect(html).toContain("aria-labelledby=");
    expect(html).toContain("aria-describedby=");
  });

  it("supports @ui-sdk/core/agent actions", async () => {
    const view = mount(inlineDrawer, {}, MARKUP);
    try {
      const agent = createAgent();
      const snapshot = agent.snapshot();
      expect(Array.isArray(snapshot)).toBe(true);

      view.api.open();
      expect(view.state.open).toBe(true);
      view.api.toggle();
      expect(view.state.open).toBe(false);
    } finally {
      view.unmount();
    }
  });

  it("preserves open/close/toggle invariants across arbitrary sequences", async () => {
    const positions: InlineDrawerPosition[] = ["start", "end", "bottom", "top", "left", "right"];
    const sizes: InlineDrawerSize[] = ["small", "medium", "large", "full"];

    await fc.assert(
      fc.property(
        fc.constantFrom(...positions),
        fc.constantFrom(...sizes),
        fc.boolean(),
        fc.array(fc.constantFrom("open", "close", "toggle"), { maxLength: 12 }),
        (position, size, separator, actions) => {
          const view = mount(inlineDrawer, { position, size, separator }, MARKUP);
          try {
            let expected = false;
            for (const action of actions) {
              if (action === "open") {
                view.api.open();
                expected = true;
              } else if (action === "close") {
                view.api.close();
                expected = false;
              } else {
                view.api.toggle();
                expected = !expected;
              }
              expect(view.state.open).toBe(expected);
              expect(must(view.part("content")).hasAttribute("hidden")).toBe(!expected);
            }
          } finally {
            view.unmount();
          }
        },
      ),
      { numRuns: 30 },
    );
  });
});
