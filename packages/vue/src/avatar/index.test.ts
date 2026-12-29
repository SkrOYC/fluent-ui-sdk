import { afterEach, describe, expect, it } from "vitest";
import { createApp, h } from "vue";
import { Avatar, AvatarFallback, AvatarImage } from "./index.js";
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

describe("@fluent-ui-sdk/vue Avatar", () => {
  it("renders Fluent Avatar variants and fallback initials", () => {
    root = document.createElement("div");
    document.body.append(root);

    const app = createApp({
      render: () =>
        h(
          Avatar,
          {
            size: 48,
            shape: "square",
            color: "brand",
            active: "active",
            "aria-label": "Ada Lovelace",
          },
          () => [
            h(AvatarImage, { src: "https://example.invalid/ada.png", alt: "Ada Lovelace" }),
            h(AvatarFallback, () => "AL"),
          ],
        ),
    });
    app.mount(root);
    cleanupApp = () => app.unmount();

    const avatarEl = asInstance(root.querySelector('[data-fluent="avatar"]'), HTMLElement);
    expect(avatarEl.dataset["shape"]).toBe("square");
    expect(avatarEl.dataset["size"]).toBe("48");
    expect(avatarEl.dataset["color"]).toBe("brand");
    expect(avatarEl.dataset["active"]).toBe("active");
    expect(avatarEl.textContent).toContain("AL");
  });
});
