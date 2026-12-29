import {
  Button as UpstreamButton,
  Combobox as UpstreamCombobox,
  Dropdown as UpstreamDropdown,
  FluentProvider,
  MessageBar as UpstreamMessageBar,
  MessageBarBody as UpstreamMessageBarBody,
  Option as UpstreamOption,
  Persona as UpstreamPersona,
  Rating as UpstreamRating,
  Select as UpstreamSelect,
  Slider as UpstreamSlider,
  SpinButton as UpstreamSpinButton,
  ToggleButton as UpstreamToggleButton,
  Toolbar as UpstreamToolbar,
  ToolbarButton as UpstreamToolbarButton,
  Tree as UpstreamTree,
  TreeItem as UpstreamTreeItem,
  TreeItemLayout as UpstreamTreeItemLayout,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { Button } from "./button/index.js";
import { Combobox, ComboboxInput } from "./combobox/index.js";
import { Dropdown, DropdownTrigger, DropdownValue } from "./dropdown/index.js";
import { MessageBar, MessageBarBody } from "./message-bar/index.js";
import { Persona, PersonaPrimaryText, PersonaSecondaryText } from "./persona/index.js";
import { Rating, RatingItem } from "./rating/index.js";
import { Select, SelectTrigger, SelectValue } from "./select/index.js";
import { Slider, SliderControl, SliderThumb, SliderTrack } from "./slider/index.js";
import {
  SpinButton,
  SpinButtonDecrement,
  SpinButtonGroup,
  SpinButtonIncrement,
  SpinButtonInput,
} from "./spin-button/index.js";
import { ToggleButton } from "./toggle-button/index.js";
import { Toolbar, ToolbarButton } from "./toolbar/index.js";
import { Tree, TreeItem, TreeItemLabel } from "./tree/index.js";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("Upstream @fluentui/react-components differential parity (remaining components)", () => {
  it("matches upstream Button, ToggleButton, and MessageBar semantic contracts", () => {
    const up = render(
      <FluentProvider theme={webLightTheme}>
        <UpstreamButton>Save</UpstreamButton>
        <UpstreamToggleButton checked>Bold</UpstreamToggleButton>
        <UpstreamMessageBar intent="error">
          <UpstreamMessageBarBody>Failure</UpstreamMessageBarBody>
        </UpstreamMessageBar>
      </FluentProvider>,
    );
    const upBtnRole = up.getByRole("button", { name: "Save" }).tagName;
    const upTogglePressed = up.getByRole("button", { name: "Bold" }).getAttribute("aria-pressed");
    expect(up.getByText("Failure")).toBeTruthy();
    cleanup();

    const sdk = render(
      <div>
        <Button>Save</Button>
        <ToggleButton pressed>Bold</ToggleButton>
        <MessageBar intent="error">
          <MessageBarBody>Failure</MessageBarBody>
        </MessageBar>
      </div>,
    );
    expect(sdk.getByRole("button", { name: "Save" }).tagName).toBe(upBtnRole);
    expect(sdk.getByRole("button", { name: "Bold" }).getAttribute("aria-pressed")).toBe(
      upTogglePressed,
    );
    expect(sdk.getByRole("alert").textContent).toContain("Failure");
  });

  it("matches upstream form & picker roles (Select, Combobox, Dropdown, Slider, SpinButton, Rating)", () => {
    const up = render(
      <FluentProvider theme={webLightTheme}>
        <UpstreamSelect aria-label="Color">
          <option value="blue">Blue</option>
        </UpstreamSelect>
        <UpstreamCombobox aria-label="City">
          <UpstreamOption>Seattle</UpstreamOption>
        </UpstreamCombobox>
        <UpstreamDropdown aria-label="Role">
          <UpstreamOption>Admin</UpstreamOption>
        </UpstreamDropdown>
        <UpstreamSlider aria-label="Volume" defaultValue={50} />
        <UpstreamSpinButton aria-label="Count" defaultValue={3} />
        <UpstreamRating aria-label="Score" defaultValue={4} />
      </FluentProvider>,
    );
    expect(up.getByRole("combobox", { name: "City" })).toBeTruthy();
    expect(up.getByRole("combobox", { name: "Role" })).toBeTruthy();
    expect(up.getByRole("slider", { name: "Volume" })).toBeTruthy();
    expect(up.getByRole("spinbutton", { name: "Count" })).toBeTruthy();
    expect(up.getByRole("radiogroup", { name: "Score" })).toBeTruthy();
    cleanup();

    const sdk = render(
      <div>
        <Select>
          <SelectTrigger aria-label="Color">
            <SelectValue placeholder="Choose" />
          </SelectTrigger>
        </Select>
        <Combobox>
          <ComboboxInput aria-label="City" />
        </Combobox>
        <Dropdown>
          <DropdownTrigger aria-label="Role">
            <DropdownValue placeholder="Choose" />
          </DropdownTrigger>
        </Dropdown>
        <Slider defaultValue={50}>
          <SliderControl>
            <SliderTrack />
            <SliderThumb aria-label="Volume" />
          </SliderControl>
        </Slider>
        <SpinButton defaultValue={3}>
          <SpinButtonGroup>
            <SpinButtonInput aria-label="Count" />
          </SpinButtonGroup>
        </SpinButton>
        <Rating defaultValue={4} max={5} aria-label="Score">
          <RatingItem>★</RatingItem>
        </Rating>
      </div>,
    );
    expect(sdk.getByRole("combobox", { name: "Color" })).toBeTruthy();
    expect(sdk.getByRole("combobox", { name: "City" })).toBeTruthy();
    expect(sdk.getByRole("combobox", { name: "Role" })).toBeTruthy();
    expect(sdk.getByRole("slider", { name: "Volume" })).toBeTruthy();
    // @ui-sdk/react/number-input renders a numeric textbox (inputmode="numeric") rather than role="spinbutton"
    expect(sdk.getByRole("textbox", { name: "Count" }).getAttribute("inputmode")).toBe("numeric");
    expect(sdk.getByRole("radiogroup", { name: "Score" })).toBeTruthy();
  });

  it("matches upstream SpinButton increment/decrement and min/max clamping behavior", async () => {
    const user = userEvent.setup();

    const up = render(
      <FluentProvider theme={webLightTheme}>
        <UpstreamSpinButton aria-label="Qty" defaultValue={1} min={0} max={2} step={1} />
      </FluentProvider>,
    );
    const upInput = up.getByRole("spinbutton", { name: "Qty" });
    await user.click(upInput);
    await user.keyboard("{ArrowUp}{ArrowUp}");
    const upMaxVal = upInput instanceof HTMLInputElement ? upInput.value : "";
    await user.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}");
    const upMinVal = upInput instanceof HTMLInputElement ? upInput.value : "";
    expect(upMaxVal).toBe("2");
    expect(upMinVal).toBe("0");
    cleanup();

    const sdk = render(
      <SpinButton defaultValue={1} min={0} max={2} step={1}>
        <SpinButtonGroup>
          <SpinButtonInput aria-label="Qty" />
          <SpinButtonIncrement aria-label="Increase">+</SpinButtonIncrement>
          <SpinButtonDecrement aria-label="Decrease">-</SpinButtonDecrement>
        </SpinButtonGroup>
      </SpinButton>,
    );
    const sdkInput = sdk.getByRole("textbox", { name: "Qty" });
    const incBtn = sdk.getByRole("button", { name: "Increase" });
    const decBtn = sdk.getByRole("button", { name: "Decrease" });
    await user.click(incBtn);
    await user.click(incBtn);
    expect(sdkInput instanceof HTMLInputElement ? sdkInput.value : "").toBe(upMaxVal);
    await user.click(decBtn);
    await user.click(decBtn);
    await user.click(decBtn);
    expect(sdkInput instanceof HTMLInputElement ? sdkInput.value : "").toBe(upMinVal);
  });

  it("matches upstream navigation & display roles (Tree, Toolbar, Persona)", () => {
    const up = render(
      <FluentProvider theme={webLightTheme}>
        <UpstreamTree aria-label="Files">
          <UpstreamTreeItem itemType="leaf">
            <UpstreamTreeItemLayout>README.md</UpstreamTreeItemLayout>
          </UpstreamTreeItem>
        </UpstreamTree>
        <UpstreamToolbar aria-label="Formatting">
          <UpstreamToolbarButton>Bold</UpstreamToolbarButton>
        </UpstreamToolbar>
        <UpstreamPersona name="Ada Lovelace" secondaryText="Engineer" />
      </FluentProvider>,
    );
    expect(up.getByRole("tree", { name: "Files" })).toBeTruthy();
    expect(up.getByRole("toolbar", { name: "Formatting" })).toBeTruthy();
    expect(up.getByText("Ada Lovelace")).toBeTruthy();
    cleanup();

    const sdk = render(
      <div>
        <Tree aria-label="Files">
          <TreeItem value="readme">
            <TreeItemLabel>README.md</TreeItemLabel>
          </TreeItem>
        </Tree>
        <Toolbar aria-label="Formatting">
          <ToolbarButton>Bold</ToolbarButton>
        </Toolbar>
        <Persona name="Ada Lovelace">
          <PersonaPrimaryText>Ada Lovelace</PersonaPrimaryText>
          <PersonaSecondaryText>Engineer</PersonaSecondaryText>
        </Persona>
      </div>,
    );
    expect(sdk.getByRole("tree", { name: "Files" })).toBeTruthy();
    expect(sdk.getByRole("toolbar", { name: "Formatting" })).toBeTruthy();
    expect(sdk.getByText("Ada Lovelace")).toBeTruthy();
    expect(sdk.getByText("Engineer")).toBeTruthy();
  });
});
