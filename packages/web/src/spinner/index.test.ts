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

describe("@fluent-ui-sdk/web Spinner", () => {
  it("registers fluent-spinner custom elements with progressbar role, linked label, and reactive attrs", async () => {
    expect(customElements.get("fluent-spinner")).toBeDefined();
    expect(customElements.get("fluent-spinner-track")).toBeDefined();
    expect(customElements.get("fluent-spinner-label")).toBeDefined();

    container = document.createElement("div");
    container.innerHTML = `
      <fluent-spinner appearance="inverted" size="large" label-position="below">
        <fluent-spinner-track></fluent-spinner-track>
        <fluent-spinner-label>Loading data</fluent-spinner-label>
      </fluent-spinner>
    `;
    document.body.append(container);
    await Promise.resolve();

    const spinnerEl = asInstance(container.querySelector("fluent-spinner"), HTMLElement);
    const labelEl = asInstance(container.querySelector("fluent-spinner-label"), HTMLElement);
    expect(spinnerEl.getAttribute("role")).toBe("progressbar");
    expect(spinnerEl.getAttribute("aria-labelledby")).toBe(labelEl.id);
    expect(spinnerEl.dataset["appearance"]).toBe("inverted");
    expect(spinnerEl.dataset["size"]).toBe("large");
    expect(spinnerEl.dataset["labelPosition"]).toBe("below");

    spinnerEl.setAttribute("appearance", "primary");
    spinnerEl.setAttribute("size", "small");
    await Promise.resolve();
    expect(spinnerEl.dataset["appearance"]).toBe("primary");
    expect(spinnerEl.dataset["size"]).toBe("small");
  });
});
