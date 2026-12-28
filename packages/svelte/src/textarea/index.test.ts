import { describe, it, expect, afterEach } from "vitest";
import { render, fireEvent, cleanup } from "@testing-library/svelte";
import { createAgent } from "@ui-sdk/core/agent";
import TextareaFixture from "../../test/textarea/TextareaFixture.svelte";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte Textarea", () => {
  it("renders Fluent variants, supports bind:value, and responds to agent setValue", async () => {
    (globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;
    const { container } = render(TextareaFixture);
    const ta = must(container.querySelector("textarea"));
    const out = must(container.querySelector('[data-testid="val"]'));

    expect(ta.dataset.fluent).toBe("textarea");
    expect(ta.dataset.appearance).toBe("filled-darker");
    expect(ta.dataset.size).toBe("large");
    expect(ta.dataset.resize).toBe("vertical");
    expect(out.textContent).toBe("Draft");

    await fireEvent.input(ta, { target: { value: "Typed notes" } });
    expect(ta.value).toBe("Typed notes");
    expect(out.textContent).toBe("Typed notes");

    const agent = createAgent();
    const result = await agent.act({
      steps: [{ ref: "Notes", action: "setValue", args: ["Agent notes"] }],
    });
    expect(result.ok).toBe(true);
    expect(ta.value).toBe("Agent notes");
  });
});
