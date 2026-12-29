import { FluentProvider, Link as UpstreamLink, webLightTheme } from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Link } from "./index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react Link", () => {
  it("matches upstream Link semantics, handles click and agent press", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn<(...args: unknown[]) => void>();
    const { container } = render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamLink appearance="subtle" inline>
            Upstream learn more
          </UpstreamLink>
        </FluentProvider>
        <Link appearance="subtle" inline onClick={onClick}>
          Learn more
        </Link>
      </div>,
    );

    const upstream = screen.getByRole("button", { name: "Upstream learn more" });
    const linkEl = screen.getByRole("button", { name: "Learn more" });
    expect(linkEl.tagName).toBe(upstream.tagName);
    expect(linkEl.dataset["fluent"]).toBe("link");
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
    expect(container.querySelector('[data-fluent="link"]')).toBe(linkEl);
  });
});
