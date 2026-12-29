import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
import { Avatar, AvatarFallback, AvatarImage } from "./index.js";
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

describe("@fluent-ui-sdk/solid Avatar", () => {
  it("renders Fluent Avatar variants and fallback initials", () => {
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <Avatar size={48} shape="square" color="brand" active="active" aria-label="Ada Lovelace">
          <AvatarImage src="https://example.invalid/ada.png" alt="Ada Lovelace" />
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
      ),
      container,
    );

    const avatarEl = asInstance(container.querySelector('[data-fluent="avatar"]'), HTMLElement);
    expect(avatarEl.dataset["shape"]).toBe("square");
    expect(avatarEl.dataset["size"]).toBe("48");
    expect(avatarEl.dataset["color"]).toBe("brand");
    expect(avatarEl.dataset["active"]).toBe("active");
    expect(avatarEl.textContent).toContain("AL");
  });
});
