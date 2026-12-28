import { render } from "@solidjs/web";
import { within } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { Textarea } from "./index.js";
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

describe("@fluent-ui-sdk/solid Textarea", () => {
  it("renders Fluent variants, handles typing, and responds to agent setValue", async () => {
    const agent = createAgent();
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <Textarea
          appearance="filled-darker-shadow"
          size="large"
          resize="vertical"
          aria-label="Description"
        />
      ),
      container,
    );

    const screen = within(container);
    const ta = asInstance(
      screen.getByRole("textbox", { name: "Description" }),
      HTMLTextAreaElement,
    );
    expect(ta.dataset["fluent"]).toBe("textarea");
    expect(ta.dataset["appearance"]).toBe("filled-darker-shadow");
    expect(ta.dataset["size"]).toBe("large");
    expect(ta.dataset["resize"]).toBe("vertical");

    const user = userEvent.setup();
    await user.type(ta, "Detailed description");
    expect(ta.value).toBe("Detailed description");

    const result = await agent.act({
      steps: [{ ref: "Description", action: "setValue", args: ["Agent description"] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(ta.value).toBe("Agent description");
  });
});
