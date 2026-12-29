import {
  Dialog as UpstreamDialog,
  DialogBody as UpstreamDialogBody,
  DialogContent as UpstreamDialogContent,
  DialogSurface as UpstreamDialogSurface,
  DialogTitle as UpstreamDialogTitle,
  DialogTrigger as UpstreamDialogTrigger,
  FluentProvider,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react Dialog", () => {
  it("matches upstream Fluent UI v9 Dialog role, opens via trigger, closes via close button and Escape, and supports agent press", async () => {
    const agent = createAgent();
    render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamDialog defaultOpen>
            <UpstreamDialogTrigger disableButtonEnhancement>
              <button type="button">Upstream open</button>
            </UpstreamDialogTrigger>
            <UpstreamDialogSurface>
              <UpstreamDialogBody>
                <UpstreamDialogTitle>Upstream title</UpstreamDialogTitle>
                <UpstreamDialogContent>Upstream body</UpstreamDialogContent>
              </UpstreamDialogBody>
            </UpstreamDialogSurface>
          </UpstreamDialog>
        </FluentProvider>

        <Dialog modalType="modal">
          <DialogTrigger>Open dialog</DialogTrigger>
          <DialogBackdrop />
          <DialogContent>
            <DialogTitle>Delete item</DialogTitle>
            <DialogDescription>This action cannot be undone.</DialogDescription>
            <DialogClose>Close</DialogClose>
          </DialogContent>
        </Dialog>
      </div>,
    );

    const upstream = screen.getByRole("dialog", { name: "Upstream title" });
    expect(upstream.getAttribute("role")).toBe("dialog");

    const user = userEvent.setup();
    const trigger = screen.getByRole("button", { name: "Open dialog" });
    await user.click(trigger);

    const dialog = document.querySelector<HTMLElement>("[data-fluent='dialog-content']");
    expect(dialog).not.toBeNull();
    expect(dialog?.getAttribute("role")).toBe(upstream.getAttribute("role"));
    expect(dialog?.getAttribute("aria-modal")).toBe("true");
    expect(dialog?.hasAttribute("data-open")).toBe(true);

    const title = screen.getByText("Delete item");
    const desc = screen.getByText("This action cannot be undone.");
    expect(title.dataset["fluent"]).toBe("dialog-title");
    expect(desc.dataset["fluent"]).toBe("dialog-description");
    expect(dialog?.getAttribute("aria-labelledby")).toBe(title.id);
    expect(dialog?.getAttribute("aria-describedby")).toBe(desc.id);

    await user.click(screen.getByRole("button", { name: "Close", hidden: true }));
    expect(document.querySelector("[data-fluent='dialog-content'][data-open]")).toBeNull();

    const openResult = await agent.act({
      steps: [{ ref: "Open dialog", action: "press" }],
    });
    expect(openResult.ok, openResult.error?.message).toBe(true);
    expect(document.querySelector("[data-fluent='dialog-content'][data-open]")).not.toBeNull();

    await user.keyboard("{Escape}");
    expect(document.querySelector("[data-fluent='dialog-content'][data-open]")).toBeNull();
  });
});
