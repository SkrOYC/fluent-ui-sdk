import { describe, it, expect } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import { applyFluentTextarea } from "./index.js";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

describe("@fluent-ui-sdk/web Textarea", () => {
  it("registers ui-textarea, applies Fluent attributes, and responds to agent setValue", async () => {
    (globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;
    expect(customElements.get("ui-textarea")).toBeDefined();

    const container = document.createElement("div");
    container.innerHTML = `<ui-textarea><textarea aria-label="Comments">Hello</textarea></ui-textarea>`;
    document.body.append(container);
    await Promise.resolve();

    const ta = must(container.querySelector("textarea"));
    applyFluentTextarea(ta, {
      appearance: "filled-darker",
      size: "large",
      resize: "vertical",
    });

    expect(ta.dataset.fluent).toBe("textarea");
    expect(ta.dataset.appearance).toBe("filled-darker");
    expect(ta.dataset.size).toBe("large");
    expect(ta.dataset.resize).toBe("vertical");

    const agent = createAgent();
    const result = await agent.act({
      steps: [{ ref: "Comments", action: "setValue", args: ["Agent comment"] }],
    });
    expect(result.ok).toBe(true);
    expect(ta.value).toBe("Agent comment");

    container.remove();
  });
});
