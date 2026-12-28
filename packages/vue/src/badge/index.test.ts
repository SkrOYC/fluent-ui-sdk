import { afterEach, describe, expect, it } from "vitest";
import { createApp, h } from "vue";
import { Badge, BadgeIcon } from "./index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

let root: HTMLDivElement | undefined;
let cleanupApp: (() => void) | undefined;

afterEach(() => {
  cleanupApp?.();
  cleanupApp = undefined;
  root?.remove();
  root = undefined;
});

describe("@fluent-ui-sdk/vue Badge", () => {
  it("renders Fluent Badge variants and icon slot", () => {
    root = document.createElement("div");
    document.body.append(root);

    const app = createApp({
      render: () =>
        h(
          Badge,
          { appearance: "tint", color: "success", shape: "rounded", size: "large", iconPosition: "after" },
          () => [h(BadgeIcon, () => "*"), "Active"],
        ),
    });
    app.mount(root);
    cleanupApp = () => app.unmount();

    const badgeEl = root.querySelector('[data-fluent="badge"]') as HTMLElement;
    expect(badgeEl.dataset.appearance).toBe("tint");
    expect(badgeEl.dataset.color).toBe("success");
    expect(badgeEl.dataset.shape).toBe("rounded");
    expect(badgeEl.dataset.size).toBe("large");
    expect(badgeEl.dataset.iconPosition).toBe("after");
    expect(badgeEl.textContent).toContain("Active");
    expect(badgeEl.querySelector('[data-fluent="badge-icon"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    );
  });
});
