import { afterEach, describe, expect, it } from "vitest";
import { applyFluentDivider } from "./index.js";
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

describe("@fluent-ui-sdk/web Divider", () => {
  it("registers ui-separator and applies Fluent Divider attributes", async () => {
    expect(customElements.get("ui-separator")).toBeDefined();

    container = document.createElement("div");
    container.innerHTML = `<ui-separator>Section</ui-separator>`;
    document.body.append(container);
    await Promise.resolve();

    const sepEl = asInstance(container.querySelector("ui-separator"), HTMLElement);
    applyFluentDivider(sepEl, {
      appearance: "brand",
      alignContent: "start",
      inset: true,
      vertical: true,
    });
    await Promise.resolve();

    expect(sepEl.getAttribute("role")).toBe("separator");
    expect(sepEl.getAttribute("aria-orientation")).toBe("vertical");
    expect(sepEl.dataset["fluent"]).toBe("divider");
    expect(sepEl.dataset["appearance"]).toBe("brand");
    expect(sepEl.dataset["alignContent"]).toBe("start");
    expect(sepEl.dataset["inset"]).toBe("true");
    expect(sepEl.textContent).toContain("Section");
  });
});
