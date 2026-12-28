import { cleanup, render } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import AvatarFixture from "../../test/avatar/AvatarFixture.svelte";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte Avatar", () => {
  it("renders Fluent Avatar variants and fallback initials", () => {
    const { container } = render(AvatarFixture);
    const avatarEl = asInstance(container.querySelector('[data-fluent="avatar"]'), HTMLElement);

    expect(avatarEl.dataset["shape"]).toBe("square");
    expect(avatarEl.dataset["size"]).toBe("48");
    expect(avatarEl.dataset["color"]).toBe("brand");
    expect(avatarEl.dataset["active"]).toBe("active");
    expect(avatarEl.textContent).toContain("AL");
  });
});
