import {
  Avatar as UpstreamAvatar,
  FluentProvider,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Avatar, AvatarFallback, AvatarImage } from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react Avatar", () => {
  it("renders Fluent Avatar variants, fallback initials, and matches upstream img role", () => {
    const { container } = render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamAvatar name="Ada Lovelace" size={48} shape="square" />
        </FluentProvider>
        <Avatar size={48} shape="square" color="brand" active="active" aria-label="Ada Lovelace">
          <AvatarImage src="https://example.invalid/ada.png" alt="Ada Lovelace" />
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
      </div>,
    );

    const imgs = screen.getAllByRole("img", { name: "Ada Lovelace" });
    expect(imgs.length).toBeGreaterThanOrEqual(1);

    const avatarEl = asInstance(container.querySelector('[data-fluent="avatar"]'), HTMLElement);
    expect(avatarEl.dataset["shape"]).toBe("square");
    expect(avatarEl.dataset["size"]).toBe("48");
    expect(avatarEl.dataset["color"]).toBe("brand");
    expect(avatarEl.dataset["active"]).toBe("active");
    expect(avatarEl.textContent).toContain("AL");
  });
});
