import { afterEach, describe, expect, it } from "vitest";
import { applyFluentProgressBar } from "./index.js";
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

describe("@fluent-ui-sdk/web ProgressBar", () => {
  it("registers ui-progress and applies Fluent ProgressBar attributes", async () => {
    expect(customElements.get("ui-progress")).toBeDefined();

    container = document.createElement("div");
    container.innerHTML = `
      <ui-progress value="0.5" max="1" aria-label="Upload progress">
        <ui-progress-track>
          <ui-progress-indicator></ui-progress-indicator>
        </ui-progress-track>
      </ui-progress>
    `;
    document.body.append(container);
    await Promise.resolve();

    const progressEl = asInstance(container.querySelector("ui-progress"), HTMLElement);
    applyFluentProgressBar(progressEl, {
      shape: "square",
      thickness: "large",
      color: "success",
    });

    expect(progressEl.getAttribute("role")).toBe("progressbar");
    expect(progressEl.getAttribute("aria-valuenow")).toBe("0.5");
    expect(progressEl.dataset["fluent"]).toBe("progress-bar");
    expect(progressEl.dataset["shape"]).toBe("square");
    expect(progressEl.dataset["thickness"]).toBe("large");
    expect(progressEl.dataset["color"]).toBe("success");
    expect(progressEl.querySelector("ui-progress-track")?.getAttribute("data-fluent")).toBe(
      "progress-bar-track",
    );
  });
});
