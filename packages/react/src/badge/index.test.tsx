import {
  Badge as UpstreamBadge,
  FluentProvider,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Badge, BadgeIcon } from "./index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react Badge", () => {
  it("renders Fluent Badge variants and icon slot alongside upstream Badge", () => {
    const { container } = render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamBadge appearance="tint" color="success" shape="rounded" size="large">
            Active
          </UpstreamBadge>
        </FluentProvider>
        <Badge appearance="tint" color="success" shape="rounded" size="large" iconPosition="after">
          <BadgeIcon>*</BadgeIcon>
          Active
        </Badge>
      </div>,
    );

    const badgeEl = container.querySelector('[data-fluent="badge"]') as HTMLElement;
    expect(badgeEl.dataset.appearance).toBe("tint");
    expect(badgeEl.dataset.color).toBe("success");
    expect(badgeEl.dataset.shape).toBe("rounded");
    expect(badgeEl.dataset.size).toBe("large");
    expect(badgeEl.dataset.iconPosition).toBe("after");
    expect(badgeEl.textContent).toContain("Active");
    expect(badgeEl.querySelector('[data-fluent="badge-icon"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    );
  });
});
