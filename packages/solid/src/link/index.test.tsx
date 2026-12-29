import { render } from "@solidjs/web";
import userEvent from "@testing-library/user-event";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Link } from "./index.js";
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

describe("@fluent-ui-sdk/solid Link", () => {
  it("renders Fluent Link with variants, click activation, and agent press", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn<(...args: unknown[]) => void>();
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <Link appearance="subtle" inline onClick={onClick}>
          Learn more
        </Link>
      ),
      container,
    );

    const linkEl = asInstance(container.querySelector('[data-fluent="link"]'), HTMLElement);
    expect(linkEl.dataset["appearance"]).toBe("subtle");
    expect(linkEl.dataset["inline"]).toBe("true");

    await user.click(linkEl);
    expect(onClick).toHaveBeenCalledTimes(1);

    const agent = createAgent();
    const result = await agent.act({
      steps: [{ ref: "Learn more", action: "press" }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(onClick).toHaveBeenCalledTimes(2);
  });
});
