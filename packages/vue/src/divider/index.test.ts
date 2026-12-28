import { afterEach, describe, expect, it } from "vitest";
import { createApp, h } from "vue";
import { Divider } from "./index.js";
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

describe("@fluent-ui-sdk/vue Divider", () => {
  it("renders Fluent Divider with separator semantics and variants", () => {
    root = document.createElement("div");
    document.body.append(root);

    const app = createApp({
      render: () =>
        h(
          Divider,
          { vertical: true, appearance: "brand", alignContent: "start", inset: true },
          () => "Section",
        ),
    });
    app.mount(root);
    cleanupApp = () => app.unmount();

    const dividerEl = asInstance(root.querySelector('[data-fluent="divider"]'), HTMLElement);
    expect(dividerEl.getAttribute("role")).toBe("separator");
    expect(dividerEl.getAttribute("aria-orientation")).toBe("vertical");
    expect(dividerEl.dataset["appearance"]).toBe("brand");
    expect(dividerEl.dataset["alignContent"]).toBe("start");
    expect(dividerEl.dataset["inset"]).toBe("true");
    expect(dividerEl.textContent).toContain("Section");
  });
});
