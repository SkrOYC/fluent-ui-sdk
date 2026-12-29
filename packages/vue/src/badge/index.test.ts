import { afterEach, describe, expect, it } from "vitest";
import { createApp, h, nextTick, ref } from "vue";
import { Badge, BadgeIcon, type BadgeAppearance, type BadgeColor } from "./index.js";
import { asInstance } from "../../test/dom.js";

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
  it("renders Fluent Badge variants, icon slot, and reactive updates", async () => {
    root = document.createElement("div");
    document.body.append(root);

    const appearance = ref<BadgeAppearance>("tint");
    const color = ref<BadgeColor>("success");

    const app = createApp({
      render: () =>
        h(
          Badge,
          {
            appearance: appearance.value,
            color: color.value,
            shape: "rounded",
            size: "large",
            iconPosition: "after",
          },
          () => [h(BadgeIcon, () => "*"), "Active"],
        ),
    });
    app.mount(root);
    cleanupApp = () => app.unmount();

    const badgeEl = asInstance(root.querySelector('[data-fluent="badge"]'), HTMLElement);
    expect(badgeEl.dataset["appearance"]).toBe("tint");
    expect(badgeEl.dataset["color"]).toBe("success");
    expect(badgeEl.dataset["shape"]).toBe("rounded");
    expect(badgeEl.dataset["size"]).toBe("large");
    expect(badgeEl.dataset["iconPosition"]).toBe("after");
    expect(badgeEl.textContent).toContain("Active");
    expect(badgeEl.querySelector('[data-fluent="badge-icon"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    );

    appearance.value = "outline";
    color.value = "warning";
    await nextTick();
    expect(badgeEl.dataset["appearance"]).toBe("outline");
    expect(badgeEl.dataset["color"]).toBe("warning");
  });
});
