import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it, vi } from "vitest";
import { applyFluentLink } from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

let container: HTMLDivElement | undefined;

afterEach(() => {
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/web Link", () => {
  it("styles ui-button as Fluent Link and supports agent press", async () => {
    container = document.createElement("div");
    container.innerHTML = `<ui-button><button type="button">Learn more</button></ui-button>`;
    document.body.append(container);
    await Promise.resolve();

    const btnEl = asInstance(container.querySelector("button"), HTMLButtonElement);
    applyFluentLink(btnEl, { appearance: "subtle", inline: true });
    expect(btnEl.dataset["fluent"]).toBe("link");
    expect(btnEl.dataset["appearance"]).toBe("subtle");
    expect(btnEl.dataset["inline"]).toBe("true");

    const onClick = vi.fn<(...args: unknown[]) => void>();
    btnEl.addEventListener("click", onClick);

    const agent = createAgent();
    const result = await agent.act({
      steps: [{ ref: "Learn more", action: "press" }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
