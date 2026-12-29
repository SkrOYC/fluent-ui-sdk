import {
  Breadcrumb as UpstreamBreadcrumb,
  BreadcrumbButton as UpstreamBreadcrumbButton,
  BreadcrumbDivider as UpstreamBreadcrumbDivider,
  BreadcrumbItem as UpstreamBreadcrumbItem,
  FluentProvider,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import {
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbDivider,
  BreadcrumbItem,
  BreadcrumbList,
} from "./index.js";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("React Breadcrumb", () => {
  it("matches upstream Fluent Breadcrumb nav/aria-current semantics and applies Fluent attributes", () => {
    const upstream = render(
      <FluentProvider theme={webLightTheme}>
        <UpstreamBreadcrumb aria-label="Breadcrumb">
          <UpstreamBreadcrumbItem>
            <UpstreamBreadcrumbButton>Home</UpstreamBreadcrumbButton>
          </UpstreamBreadcrumbItem>
          <UpstreamBreadcrumbDivider />
          <UpstreamBreadcrumbItem>
            <UpstreamBreadcrumbButton current>Settings</UpstreamBreadcrumbButton>
          </UpstreamBreadcrumbItem>
        </UpstreamBreadcrumb>
      </FluentProvider>,
    );
    const upstreamNav = upstream.getByRole("navigation", { name: "Breadcrumb" });
    const upstreamCurrent = upstream.getByRole("button", { name: "Settings" });
    expect(upstreamNav).toBeTruthy();
    expect(upstreamCurrent.getAttribute("aria-current")).toBe("page");
    cleanup();

    const view = render(
      <Breadcrumb size="large" focusMode="arrow" label="Path">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbButton type="button">Home</BreadcrumbButton>
          </BreadcrumbItem>
          <BreadcrumbDivider>/</BreadcrumbDivider>
          <BreadcrumbItem>
            <BreadcrumbButton type="button" current>
              Settings
            </BreadcrumbButton>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );

    const nav = view.getByRole("navigation", { name: "Path" });
    const currentBtn = view.getByRole("button", { name: "Settings" });
    expect(nav.getAttribute("data-fluent")).toBe("breadcrumb");
    expect(nav.getAttribute("data-size")).toBe("large");
    expect(nav.getAttribute("data-focus-mode")).toBe("arrow");
    expect(currentBtn.getAttribute("aria-current")).toBe("page");
    expect(
      view.container
        .querySelector('[data-fluent="breadcrumb-divider"]')
        ?.getAttribute("aria-hidden"),
    ).toBe("true");
  });
});
