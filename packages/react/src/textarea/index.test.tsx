import {
  FluentProvider,
  Textarea as UpstreamTextarea,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import { Textarea } from "./index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react Textarea", () => {
  it("matches upstream Fluent UI v9 Textarea semantics, handles typing, and responds to agent setValue", async () => {
    const agent = createAgent();
    render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamTextarea appearance="filled-darker" aria-label="Upstream notes" />
        </FluentProvider>
        <Textarea
          appearance="filled-darker"
          size="large"
          resize="vertical"
          aria-label="Release notes"
        />
      </div>,
    );

    const upstream = screen.getByRole("textbox", { name: "Upstream notes" });
    const ta = asInstance(
      screen.getByRole("textbox", { name: "Release notes" }),
      HTMLTextAreaElement,
    );

    expect(ta.tagName).toBe(upstream.tagName);
    expect(ta.dataset["fluent"]).toBe("textarea");
    expect(ta.dataset["appearance"]).toBe("filled-darker");
    expect(ta.dataset["size"]).toBe("large");
    expect(ta.dataset["resize"]).toBe("vertical");

    const user = userEvent.setup();
    await user.type(ta, "Updated notes");
    expect(ta.value).toBe("Updated notes");

    const result = await agent.act({
      steps: [{ ref: "Release notes", action: "setValue", args: ["Agent summary"] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(ta.value).toBe("Agent summary");
  });
});
