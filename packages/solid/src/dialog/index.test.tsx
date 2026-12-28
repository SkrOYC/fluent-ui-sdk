import { render } from "@solidjs/web";
import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { flush } from "solid-js";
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

let dispose: (() => void) | undefined;
let container: HTMLDivElement | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/solid Dialog", () => {
  it("opens via trigger, closes via close button and Escape, and supports agent press", async () => {
    const agent = createAgent();
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <Dialog modalType="modal">
          <DialogTrigger>Open dialog</DialogTrigger>
          <DialogBackdrop />
          <DialogContent>
            <DialogTitle>Delete item</DialogTitle>
            <DialogDescription>This action cannot be undone.</DialogDescription>
            <DialogClose>Close</DialogClose>
          </DialogContent>
        </Dialog>
      ),
      container,
    );
    flush();

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Open dialog" }));
    flush();

    const dialog = document.querySelector<HTMLElement>("[data-fluent='dialog-content']");
    expect(dialog?.getAttribute("role")).toBe("dialog");
    expect(dialog?.hasAttribute("data-open")).toBe(true);

    const title = screen.getByText("Delete item");
    const desc = screen.getByText("This action cannot be undone.");
    expect(title.dataset["fluent"]).toBe("dialog-title");
    expect(desc.dataset["fluent"]).toBe("dialog-description");
    expect(dialog?.getAttribute("aria-labelledby")).toBe(title.id);
    expect(dialog?.getAttribute("aria-describedby")).toBe(desc.id);

    await user.click(screen.getByRole("button", { name: "Close", hidden: true }));
    flush();
    expect(document.querySelector("[data-fluent='dialog-content'][data-open]")).toBeNull();

    const openResult = await agent.act({
      steps: [{ ref: "Open dialog", action: "press" }],
    });
    flush();
    expect(openResult.ok, openResult.error?.message).toBe(true);
    expect(document.querySelector("[data-fluent='dialog-content'][data-open]")).not.toBeNull();

    await user.keyboard("{Escape}");
    flush();
    expect(document.querySelector("[data-fluent='dialog-content'][data-open]")).toBeNull();
  });
});
