import { render } from "@solidjs/web";
import { within } from "@testing-library/dom";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import {
  MessageBar,
  MessageBarActions,
  MessageBarBody,
  MessageBarDismiss,
  MessageBarTitle,
} from "./index.js";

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

describe("@fluent-ui-sdk/solid MessageBar", () => {
  it("renders intent semantics and dismisses via agent action", async () => {
    const agent = createAgent();
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <MessageBar intent="success" aria-label="Upload complete">
          <MessageBarBody>
            <MessageBarTitle>Uploaded</MessageBarTitle>
            Ready to share.
          </MessageBarBody>
          <MessageBarActions>
            <MessageBarDismiss aria-label="Dismiss upload">×</MessageBarDismiss>
          </MessageBarActions>
        </MessageBar>
      ),
      container,
    );

    const screen = within(container);
    const status = screen.getByRole("status");
    expect(status.getAttribute("data-intent")).toBe("success");

    const result = await agent.act({
      steps: [{ ref: "Upload complete", action: "dismiss" }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(status.hasAttribute("data-dismissed")).toBe(true);
  });
});
