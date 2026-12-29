import { cleanup, render } from "@testing-library/react";
import * as fc from "fast-check";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { Avatar, AvatarFallback } from "./avatar/index.js";
import { Badge } from "./badge/index.js";
import {
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbItem,
  BreadcrumbList,
} from "./breadcrumb/index.js";
import {
  Button,
  type ButtonAppearance,
  type ButtonShape,
  type ButtonSize,
} from "./button/index.js";
import { Divider } from "./divider/index.js";
import { Field, FieldLabel } from "./field/index.js";
import { Input } from "./input/index.js";
import { Link } from "./link/index.js";
import { MessageBar, MessageBarBody, MessageBarTitle } from "./message-bar/index.js";
import { Persona, PersonaPrimaryText } from "./persona/index.js";
import { ProgressBar, ProgressTrack } from "./progress-bar/index.js";
import { Spinner, SpinnerLabel, SpinnerTrack } from "./spinner/index.js";
import { ToggleButton } from "./toggle-button/index.js";
import { Toolbar, ToolbarButton } from "./toolbar/index.js";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react SSR, RTL & property invariants", () => {
  it("renders broad Fluent component catalog cleanly on the server via renderToString", () => {
    const html = renderToString(
      <div>
        <Button appearance="primary" size="large" shape="circular">
          Save
        </Button>
        <ToggleButton appearance="subtle" size="small">
          Mute
        </ToggleButton>
        <Badge appearance="tint" color="success">
          Ready
        </Badge>
        <MessageBar intent="info">
          <MessageBarBody>
            <MessageBarTitle>Status</MessageBarTitle>
            All systems operational.
          </MessageBarBody>
        </MessageBar>
        <Avatar size={32} aria-label="Ada Lovelace">
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
        <Divider />
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input aria-label="Email" />
        </Field>
        <Link appearance="subtle">Docs</Link>
        <ProgressBar value={40} max={100}>
          <ProgressTrack />
        </ProgressBar>
        <Spinner size="medium">
          <SpinnerTrack />
          <SpinnerLabel>Loading</SpinnerLabel>
        </Spinner>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbButton>Home</BreadcrumbButton>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Toolbar aria-label="Tools">
          <ToolbarButton>Cut</ToolbarButton>
        </Toolbar>
        <Persona name="Grace Hopper">
          <PersonaPrimaryText>Grace Hopper</PersonaPrimaryText>
        </Persona>
      </div>,
    );
    for (const marker of [
      'data-fluent="button"',
      'data-appearance="primary"',
      'data-fluent="toggle-button"',
      'data-fluent="badge"',
      'data-intent="info"',
      'data-fluent="avatar"',
      'data-fluent="divider"',
      'data-fluent="field"',
      'data-fluent="input"',
      'data-fluent="link"',
      'data-fluent="progress-bar"',
      'data-fluent="spinner"',
      'data-fluent="breadcrumb"',
      'data-fluent="toolbar"',
      'data-fluent="persona"',
    ]) {
      expect(html).toContain(marker);
    }
  });

  it("preserves semantic attributes cleanly inside RTL (dir=rtl) containers", () => {
    const { container } = render(
      <div dir="rtl">
        <Button appearance="primary">حفظ</Button>
        <MessageBar intent="warning">
          <MessageBarBody>تنبيه</MessageBarBody>
        </MessageBar>
      </div>,
    );
    expect(container.firstElementChild?.getAttribute("dir")).toBe("rtl");
    expect(container.querySelector('[data-fluent="button"]')?.textContent).toBe("حفظ");
    expect(
      container.querySelector('[data-fluent="message-bar"]')?.getAttribute("data-intent"),
    ).toBe("warning");
  });

  it("maps every Button variant combination faithfully to DOM data attributes", async () => {
    const appearances: ButtonAppearance[] = [
      "secondary",
      "primary",
      "outline",
      "subtle",
      "transparent",
    ];
    const sizes: ButtonSize[] = ["small", "medium", "large"];
    const shapes: ButtonShape[] = ["rounded", "circular", "square"];

    await fc.assert(
      fc.property(
        fc.constantFrom(...appearances),
        fc.constantFrom(...sizes),
        fc.constantFrom(...shapes),
        (appearance, size, shape) => {
          const { container, unmount } = render(
            <Button appearance={appearance} size={size} shape={shape}>
              Action
            </Button>,
          );
          try {
            const btn = container.querySelector('[data-fluent="button"]');
            expect(btn?.getAttribute("data-appearance")).toBe(appearance);
            expect(btn?.getAttribute("data-size")).toBe(size);
            expect(btn?.getAttribute("data-shape")).toBe(shape);
          } finally {
            unmount();
          }
        },
      ),
      { numRuns: 20 },
    );
  });
});
