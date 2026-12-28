import { cleanup, render, screen } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import DividerFixture from "../../test/divider/DividerFixture.svelte";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte Divider", () => {
  it("renders Fluent Divider with separator semantics and variants", () => {
    const { container } = render(DividerFixture);
    const sep = screen.getByRole("separator");
    expect(sep.getAttribute("aria-orientation")).toBe("vertical");

    const dividerEl = asInstance(container.querySelector('[data-fluent="divider"]'), HTMLElement);
    expect(dividerEl.dataset["appearance"]).toBe("brand");
    expect(dividerEl.dataset["alignContent"]).toBe("start");
    expect(dividerEl.dataset["inset"]).toBe("true");
    expect(dividerEl.textContent).toContain("Section");
  });
});
