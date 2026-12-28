import { createSignal, flush } from "solid-js";
import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
import { Badge, BadgeIcon, type BadgeAppearance, type BadgeColor } from "./index.js";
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

describe("@fluent-ui-sdk/solid Badge", () => {
  it("renders Fluent Badge variants, icon slot, and reactive updates", () => {
    container = document.createElement("div");
    document.body.append(container);

    const [appearance, setAppearance] = createSignal<BadgeAppearance>("tint");
    const [color, setColor] = createSignal<BadgeColor>("success");

    dispose = render(
      () => (
        <Badge
          appearance={appearance()}
          color={color()}
          shape="rounded"
          size="large"
          iconPosition="after"
        >
          <BadgeIcon>*</BadgeIcon>
          Active
        </Badge>
      ),
      container,
    );

    const badgeEl = asInstance(container.querySelector('[data-fluent="badge"]'), HTMLElement);
    expect(badgeEl.dataset["appearance"]).toBe("tint");
    expect(badgeEl.dataset["color"]).toBe("success");
    expect(badgeEl.dataset["shape"]).toBe("rounded");
    expect(badgeEl.dataset["size"]).toBe("large");
    expect(badgeEl.dataset["iconPosition"]).toBe("after");
    expect(badgeEl.textContent).toContain("Active");
    expect(badgeEl.querySelector('[data-fluent="badge-icon"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    );

    setAppearance("outline");
    setColor("warning");
    flush();
    expect(badgeEl.dataset["appearance"]).toBe("outline");
    expect(badgeEl.dataset["color"]).toBe("warning");
  });
});
