import { afterEach, describe, expect, it } from "vitest";
import "./index.js";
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

describe("@fluent-ui-sdk/web Badge", () => {
  it("registers fluent-badge and fluent-badge-icon custom elements with reactive attrs", async () => {
    expect(customElements.get("fluent-badge")).toBeDefined();
    expect(customElements.get("fluent-badge-icon")).toBeDefined();

    container = document.createElement("div");
    container.innerHTML = `
      <fluent-badge appearance="tint" color="success" shape="rounded" size="large" icon-position="after">
        <fluent-badge-icon>*</fluent-badge-icon>
        Active
      </fluent-badge>
    `;
    document.body.append(container);
    await Promise.resolve();

    const badgeEl = asInstance(container.querySelector("fluent-badge"), HTMLElement);
    expect(badgeEl.dataset["fluent"]).toBe("badge");
    expect(badgeEl.dataset["appearance"]).toBe("tint");
    expect(badgeEl.dataset["color"]).toBe("success");
    expect(badgeEl.dataset["shape"]).toBe("rounded");
    expect(badgeEl.dataset["size"]).toBe("large");
    expect(badgeEl.dataset["iconPosition"]).toBe("after");
    expect(badgeEl.querySelector("fluent-badge-icon")?.getAttribute("aria-hidden")).toBe("true");

    badgeEl.setAttribute("appearance", "outline");
    badgeEl.setAttribute("color", "warning");
    await Promise.resolve();
    expect(badgeEl.dataset["appearance"]).toBe("outline");
    expect(badgeEl.dataset["color"]).toBe("warning");
  });
});
