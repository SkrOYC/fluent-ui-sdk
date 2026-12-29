import { checkServer, mount, partAttrs } from "@ui-sdk/core/testing";
import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { messageBar, type MessageBarIntent, type MessageBarPoliteness } from "./index.js";
import { must } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

const MARKUP = `
  <root aria-label="System notice">
    <body>
      <title>Update available</title>
      Restart to apply changes.
    </body>
    <actions>
      <dismiss aria-label="Dismiss notice">×</dismiss>
    </actions>
  </root>
`;

describe("messageBar primitive", () => {
  it("defaults politeness from intent and exposes ARIA live roles", () => {
    const infoView = mount(messageBar, { intent: "info" }, MARKUP);
    try {
      expect(infoView.root.getAttribute("role")).toBe("status");
      expect(infoView.root.getAttribute("aria-live")).toBe("polite");
      expect(infoView.root.getAttribute("data-intent")).toBe("info");
      expect(infoView.root.hasAttribute("data-dismissed")).toBe(false);
    } finally {
      infoView.unmount();
    }

    const errorView = mount(messageBar, { intent: "error" }, MARKUP);
    try {
      expect(errorView.root.getAttribute("role")).toBe("alert");
      expect(errorView.root.getAttribute("aria-live")).toBe("assertive");
      expect(errorView.root.getAttribute("data-intent")).toBe("error");
    } finally {
      errorView.unmount();
    }
  });

  it("dismisses on click and keyboard activation and supports restore", async () => {
    const view = mount(messageBar, { intent: "warning" }, MARKUP);
    try {
      const dismissBtn = view.part("dismiss");
      expect(dismissBtn).toBeTruthy();
      await view.keys("Tab", "Enter");
      expect(view.state.dismissed).toBe(true);
      expect(view.root.hasAttribute("data-dismissed")).toBe(true);
      expect(view.changes.at(-1)).toMatchObject({
        key: "dismissed",
        value: true,
        reason: "dismiss",
        source: "keyboard",
      });

      view.api.restore();
      expect(view.state.dismissed).toBe(false);
      expect(view.root.hasAttribute("data-dismissed")).toBe(false);
      expect(view.changes.at(-1)).toMatchObject({
        key: "dismissed",
        value: false,
        reason: "restore",
      });
    } finally {
      view.unmount();
    }
  });

  it("supports cancelling dismiss via onDismissedChange", async () => {
    const view = mount(
      messageBar,
      {
        onDismissedChange: (_value, details) => {
          details.cancel();
        },
      },
      MARKUP,
    );
    try {
      await view.click(must(view.part("dismiss")));
      expect(view.state.dismissed).toBe(false);
      expect(view.root.hasAttribute("data-dismissed")).toBe(false);
    } finally {
      view.unmount();
    }
  });

  it("renders cleanly on the server", () => {
    checkServer(messageBar, { intent: "success" }, MARKUP);
  });

  it("preserves dismiss/restore idempotency across arbitrary action sequences", async () => {
    const intents: MessageBarIntent[] = ["info", "warning", "error", "success"];
    const politenesses: (MessageBarPoliteness | undefined)[] = [undefined, "assertive", "polite"];

    await fc.assert(
      fc.property(
        fc.constantFrom(...intents),
        fc.constantFrom(...politenesses),
        fc.array(fc.constantFrom("dismiss", "restore"), { maxLength: 12 }),
        (intent, politeness, actions) => {
          const view = mount(messageBar, { intent, politeness }, MARKUP);
          try {
            let expected = false;
            for (const action of actions) {
              if (action === "dismiss") {
                view.api.dismiss();
                expected = true;
              } else {
                view.api.restore();
                expected = false;
              }
              expect(view.state.dismissed).toBe(expected);
              expect(view.root.hasAttribute("data-dismissed")).toBe(expected);
            }
          } finally {
            view.unmount();
          }
        },
      ),
    );
  });

  it("preserves explicit politeness override when intent changes via sync", () => {
    const inst = messageBar({ id: "mb-politeness", intent: "info", politeness: "assertive" });
    try {
      inst.setOptions({ id: "mb-politeness", intent: "success" });
      const rootAttrs = partAttrs(inst.part("root"));
      expect(rootAttrs["aria-live"]).toBe("assertive");
      expect(rootAttrs["role"]).toBe("alert");
      inst.setOptions({ id: "mb-politeness", intent: "info", politeness: undefined });
      const clearedAttrs = partAttrs(inst.part("root"));
      expect(clearedAttrs["aria-live"]).toBe("polite");
      expect(clearedAttrs["role"]).toBe("status");
    } finally {
      inst.destroy();
    }
  });
});
