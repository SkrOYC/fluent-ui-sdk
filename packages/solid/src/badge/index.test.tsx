import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
import { Badge, BadgeIcon } from "./index.js";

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

describe("@fluent-ui-sdk/solid Badge", () => {
  it("renders Fluent Badge variants and icon slot", () => {
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <Badge appearance="tint" color="success" shape="rounded" size="large" iconPosition="after">
          <BadgeIcon>*</BadgeIcon>
          Active
        </Badge>
      ),
      container,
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
