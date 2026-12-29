import { createAgent } from "@ui-sdk/core/agent";
import { checkServer, mount, partAttrs } from "@ui-sdk/core/testing";
import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import {
  spinner,
  type SpinnerAppearance,
  type SpinnerLabelPosition,
  type SpinnerSize,
} from "./index.js";

globalThis.__UI_SDK_STRICT__ = true;

const MARKUP = `
  <root>
    <track></track>
    <label>Loading data</label>
  </root>
`;

const UNLABELED_MARKUP = `
  <root>
    <track></track>
  </root>
`;

describe("spinner primitive", () => {
  it("exposes progressbar role and links label via aria-labelledby", () => {
    const view = mount(spinner, {}, MARKUP);
    try {
      expect(view.root.getAttribute("role")).toBe("progressbar");
      expect(view.root.getAttribute("data-fluent")).toBe("spinner");
      expect(view.root.getAttribute("data-appearance")).toBe("primary");
      expect(view.root.getAttribute("data-size")).toBe("medium");
      expect(view.root.getAttribute("data-label-position")).toBe("after");

      const labelEl = view.part("label");
      expect(labelEl?.id).toBeTruthy();
      expect(view.root.getAttribute("aria-labelledby")).toBe(labelEl?.id);
      expect(view.part("track")?.getAttribute("aria-hidden")).toBe("true");
    } finally {
      view.unmount();
    }
  });

  it("omits aria-labelledby when rendered without a label slot", () => {
    const view = mount(spinner, {}, UNLABELED_MARKUP);
    try {
      expect(view.root.getAttribute("role")).toBe("progressbar");
      expect(view.root.getAttribute("aria-labelledby")).toBeNull();
      expect(view.part("track")?.getAttribute("aria-hidden")).toBe("true");
    } finally {
      view.unmount();
    }
  });

  it("reactively updates state and attributes via sync", () => {
    const inst = spinner({ id: "spinner-test" });
    try {
      inst.setOptions({
        id: "spinner-test",
        appearance: "inverted",
        size: "huge",
        labelPosition: "above",
        labeled: true,
      });
      const attrs = partAttrs(inst.part("root"));
      expect(attrs["data-appearance"]).toBe("inverted");
      expect(attrs["data-size"]).toBe("huge");
      expect(attrs["data-label-position"]).toBe("above");
      expect(attrs["aria-labelledby"]).toBe(partAttrs(inst.part("label"))["id"]);
    } finally {
      inst.destroy();
    }
  });

  it("renders cleanly on the server including SSR aria-labelledby when labeled is true", () => {
    const html = checkServer(
      spinner,
      { appearance: "inverted", size: "large", labelPosition: "below", labeled: true },
      MARKUP,
    );
    const labelIdMatch = html.match(/id="([^"]+-label)"/);
    expect(labelIdMatch?.[1]).toBeTruthy();
    expect(html).toContain(`aria-labelledby="${labelIdMatch?.[1]}"`);
  });

  it("reflects all variant combinations faithfully into DOM data attributes", async () => {
    const appearances: SpinnerAppearance[] = ["primary", "inverted"];
    const sizes: SpinnerSize[] = [
      "extra-tiny",
      "tiny",
      "extra-small",
      "small",
      "medium",
      "large",
      "extra-large",
      "huge",
    ];
    const labelPositions: SpinnerLabelPosition[] = ["before", "after", "above", "below"];

    await fc.assert(
      fc.property(
        fc.constantFrom(...appearances),
        fc.constantFrom(...sizes),
        fc.constantFrom(...labelPositions),
        (appearance, size, labelPosition) => {
          const view = mount(spinner, { appearance, size, labelPosition }, MARKUP);
          try {
            expect(view.root.getAttribute("role")).toBe("progressbar");
            expect(view.root.getAttribute("data-appearance")).toBe(appearance);
            expect(view.root.getAttribute("data-size")).toBe(size);
            expect(view.root.getAttribute("data-label-position")).toBe(labelPosition);
          } finally {
            view.unmount();
          }
        },
      ),
    );
  });

  it("exposes read-only agent visibility metadata without throwing", () => {
    const view = mount(spinner, {}, MARKUP);
    try {
      const agent = createAgent();
      const snapshot = agent.snapshot();
      expect(Array.isArray(snapshot)).toBe(true);
    } finally {
      view.unmount();
    }
  });

  it("provides fallback aria-label when unlabeled", () => {
    const view = mount(spinner, {}, UNLABELED_MARKUP);
    try {
      expect(view.root.getAttribute("aria-label")).toBe("Loading");
    } finally {
      view.unmount();
    }
  });
});
