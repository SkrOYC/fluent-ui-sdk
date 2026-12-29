import { cleanup, render, screen } from "@testing-library/react";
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

afterEach(cleanup);

describe("@fluent-ui-sdk/react MessageBar", () => {
  it("renders intent semantics and dismisses via agent action", async () => {
    const agent = createAgent();
    render(
      <MessageBar intent="error" aria-label="Sync error">
        <MessageBarBody>
          <MessageBarTitle>Sync failed</MessageBarTitle>
          Retry in a moment.
        </MessageBarBody>
        <MessageBarActions>
          <MessageBarDismiss aria-label="Dismiss error">×</MessageBarDismiss>
        </MessageBarActions>
      </MessageBar>,
    );

    const alert = screen.getByRole("alert");
    expect(alert.getAttribute("data-intent")).toBe("error");

    const result = await agent.act({
      steps: [{ ref: "Sync error", action: "dismiss" }],
    });
    expect(result.ok, result.error?.message).toBe(true);
    expect(alert.hasAttribute("data-dismissed")).toBe(true);
  });
});
