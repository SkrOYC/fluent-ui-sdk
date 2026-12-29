import { afterEach, describe, expect, it } from "vitest";
import { applyFluentAvatar } from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

let container: HTMLDivElement | undefined;

afterEach(() => {
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/web Avatar", () => {
  it("registers ui-avatar, applies Fluent attributes, and renders fallback", async () => {
    expect(customElements.get("ui-avatar")).toBeDefined();

    container = document.createElement("div");
    container.innerHTML = `
      <ui-avatar>
        <img src="https://example.invalid/ada.png" alt="Ada Lovelace" />
        <ui-avatar-fallback>AL</ui-avatar-fallback>
      </ui-avatar>
    `;
    document.body.append(container);
    await Promise.resolve();

    const avatarEl = asInstance(container.querySelector("ui-avatar"), HTMLElement);
    applyFluentAvatar(avatarEl, {
      shape: "square",
      size: 48,
      color: "brand",
      active: "active",
    });

    expect(avatarEl.dataset["fluent"]).toBe("avatar");
    expect(avatarEl.dataset["shape"]).toBe("square");
    expect(avatarEl.dataset["size"]).toBe("48");
    expect(avatarEl.dataset["color"]).toBe("brand");
    expect(avatarEl.dataset["active"]).toBe("active");
    expect(avatarEl.textContent).toContain("AL");
  });
});
