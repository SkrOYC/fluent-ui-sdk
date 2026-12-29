import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
import { Divider } from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

let dispose: (() => void) | undefined;
let container: HTMLDivElement | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/solid Divider", () => {
  it("renders Fluent Divider with separator semantics and variants", () => {
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <Divider vertical appearance="brand" alignContent="start" inset>
          Section
        </Divider>
      ),
      container,
    );

    const dividerEl = asInstance(container.querySelector('[data-fluent="divider"]'), HTMLElement);
    expect(dividerEl.getAttribute("role")).toBe("separator");
    expect(dividerEl.getAttribute("aria-orientation")).toBe("vertical");
    expect(dividerEl.dataset["appearance"]).toBe("brand");
    expect(dividerEl.dataset["alignContent"]).toBe("start");
    expect(dividerEl.dataset["inset"]).toBe("true");
    expect(dividerEl.textContent).toContain("Section");
  });
});
