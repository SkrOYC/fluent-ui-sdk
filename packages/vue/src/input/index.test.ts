import { cleanup, render, screen } from "@testing-library/vue";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h } from "vue";
import { createAgent } from "../agent/index.js";
import { Input } from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/vue Input", () => {
  it("renders Fluent Input variants, typing, and agent fill", async () => {
    const agent = createAgent();
    const Harness = defineComponent({
      setup() {
        return () =>
          h(Input, {
            appearance: "underline",
            size: "large",
            "aria-label": "Project name",
          });
      },
    });

    render(Harness);

    const input = asInstance(
      screen.getByRole("textbox", {
        name: "Project name",
      }),
      HTMLInputElement,
    );
    expect(input.getAttribute("data-fluent")).toBe("input");
    expect(input.getAttribute("data-appearance")).toBe("underline");
    expect(input.getAttribute("data-size")).toBe("large");

    const user = userEvent.setup();
    await user.type(input, "Vue");
    expect(input.value).toBe("Vue");

    const fillResult = await agent.act({
      steps: [{ ref: "Project name", action: "setValue", args: ["Fluent Vue"] }],
    });
    expect(fillResult.ok, fillResult.error?.message).toBe(true);
    expect(input.value).toBe("Fluent Vue");
  });
});
