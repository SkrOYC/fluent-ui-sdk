import {
  FluentProvider,
  TeachingPopover as UpstreamTeachingPopover,
  TeachingPopoverBody as UpstreamTeachingPopoverBody,
  TeachingPopoverFooter as UpstreamTeachingPopoverFooter,
  TeachingPopoverHeader as UpstreamTeachingPopoverHeader,
  TeachingPopoverSurface as UpstreamTeachingPopoverSurface,
  TeachingPopoverTitle as UpstreamTeachingPopoverTitle,
  TeachingPopoverTrigger as UpstreamTeachingPopoverTrigger,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import {
  TeachingPopover,
  TeachingPopoverArrow,
  TeachingPopoverBody,
  TeachingPopoverClose,
  TeachingPopoverFooter,
  TeachingPopoverHeader,
  TeachingPopoverSurface,
  TeachingPopoverTitle,
  TeachingPopoverTrigger,
} from "./index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

afterEach(cleanup);

describe("React TeachingPopover", () => {
  it("matches upstream Fluent TeachingPopover dialog role, renders Fluent attributes & structure, and closes cleanly", () => {
    render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamTeachingPopover open trapFocus>
            <UpstreamTeachingPopoverTrigger>
              <button type="button">Upstream trigger</button>
            </UpstreamTeachingPopoverTrigger>
            <UpstreamTeachingPopoverSurface>
              <UpstreamTeachingPopoverHeader>
                Tip 1 of 3
              </UpstreamTeachingPopoverHeader>
              <UpstreamTeachingPopoverBody>
                <UpstreamTeachingPopoverTitle>
                  Upstream title
                </UpstreamTeachingPopoverTitle>
                Upstream body
              </UpstreamTeachingPopoverBody>
              <UpstreamTeachingPopoverFooter primary="Upstream OK" />
            </UpstreamTeachingPopoverSurface>
          </UpstreamTeachingPopover>
        </FluentProvider>

        <TeachingPopover>
          <TeachingPopoverTrigger>Learn more</TeachingPopoverTrigger>
          <TeachingPopoverSurface appearance="brand" size="large">
            <TeachingPopoverArrow />
            <TeachingPopoverHeader>Tip 1 of 3</TeachingPopoverHeader>
            <TeachingPopoverTitle>New keyboard shortcuts</TeachingPopoverTitle>
            <TeachingPopoverBody>
              Press Ctrl+K anywhere to jump to commands.
            </TeachingPopoverBody>
            <TeachingPopoverFooter layout="vertical">
              <TeachingPopoverClose>Got it</TeachingPopoverClose>
            </TeachingPopoverFooter>
          </TeachingPopoverSurface>
        </TeachingPopover>
      </div>,
    );

    const upstream = screen.getByRole("dialog");
    expect(upstream.getAttribute("role")).toBe("dialog");

    const trigger = screen.getByRole("button", { name: "Learn more" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(trigger);

    const surface = document.querySelector<HTMLElement>(
      '[data-fluent="teaching-popover-surface"]',
    );
    expect(surface).not.toBeNull();
    expect(surface?.getAttribute("role")).toBe(upstream.getAttribute("role"));
    expect(surface?.getAttribute("data-appearance")).toBe("brand");
    expect(surface?.getAttribute("data-size")).toBe("large");
    expect(surface?.getAttribute("aria-labelledby")).toBeTruthy();
    expect(surface?.getAttribute("aria-describedby")).toBeTruthy();
    expect(
      surface?.querySelector('[data-fluent="teaching-popover-header"]')
        ?.textContent,
    ).toBe("Tip 1 of 3");
    expect(
      surface
        ?.querySelector('[data-fluent="teaching-popover-footer"]')
        ?.getAttribute("data-layout"),
    ).toBe("vertical");
    expect(
      surface?.querySelector('[data-fluent="teaching-popover-arrow"]'),
    ).not.toBeNull();

    const closeBtn = screen.getByRole("button", {
      name: "Got it",
      hidden: true,
    });
    fireEvent.click(closeBtn);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("can be opened via @ui-sdk/core/agent", async () => {
    render(
      <TeachingPopover>
        <TeachingPopoverTrigger>Show walkthrough</TeachingPopoverTrigger>
        <TeachingPopoverSurface appearance="default" size="small">
          <TeachingPopoverTitle>Walkthrough</TeachingPopoverTitle>
        </TeachingPopoverSurface>
      </TeachingPopover>,
    );

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Show walkthrough", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);

    const surface = document.querySelector<HTMLElement>(
      '[data-fluent="teaching-popover-surface"]',
    );
    expect(surface).not.toBeNull();
    expect(surface?.getAttribute("data-appearance")).toBe("default");
    expect(surface?.getAttribute("data-size")).toBe("small");
  });
});
