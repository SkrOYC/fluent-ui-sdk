// @vitest-environment node
import manifest from "../../parity-spec/manifest.json" with { type: "json" };
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./accordion/index.js";
import { Avatar, AvatarFallback } from "./avatar/index.js";
import { Badge } from "./badge/index.js";
import {
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbItem,
  BreadcrumbList,
} from "./breadcrumb/index.js";
import { Button } from "./button/index.js";
import { Calendar, CalendarHeading } from "./calendar/index.js";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselSlider,
  CarouselViewport,
} from "./carousel/index.js";
import { Checkbox, CheckboxIndicator } from "./checkbox/index.js";
import { Combobox, ComboboxInput } from "./combobox/index.js";
import { DataGrid, DataGridBody, DataGridCell, DataGridRow } from "./data-grid/index.js";
import { DatePicker, DatePickerInput } from "./date-picker/index.js";
import { Dialog, DialogTrigger } from "./dialog/index.js";
import { Divider } from "./divider/index.js";
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "./drawer/index.js";
import { Dropdown, DropdownTrigger, DropdownValue } from "./dropdown/index.js";
import { Field, FieldLabel } from "./field/index.js";
import { Input } from "./input/index.js";
import { Link } from "./link/index.js";
import { Menu, MenuTrigger } from "./menu/index.js";
import { MessageBar, MessageBarBody, MessageBarTitle } from "./message-bar/index.js";
import { Overflow, OverflowItem } from "./overflow/index.js";
import { Persona, PersonaPrimaryText } from "./persona/index.js";
import { Popover, PopoverTrigger } from "./popover/index.js";
import { ProgressBar, ProgressTrack } from "./progress-bar/index.js";
import { Radio, RadioGroup } from "./radio-group/index.js";
import { Rating, RatingItem } from "./rating/index.js";
import { Select, SelectTrigger, SelectValue } from "./select/index.js";
import { Slider, SliderControl, SliderThumb, SliderTrack } from "./slider/index.js";
import { SpinButton, SpinButtonGroup, SpinButtonInput } from "./spin-button/index.js";
import { Spinner, SpinnerLabel, SpinnerTrack } from "./spinner/index.js";
import { ColorSwatch, SwatchPicker, SwatchPickerGroup } from "./swatch-picker/index.js";
import { Switch, SwitchThumb } from "./switch/index.js";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./tabs/index.js";
import { TagPicker, TagPickerControl } from "./tag-picker/index.js";
import { TeachingPopover, TeachingPopoverTrigger } from "./teaching-popover/index.js";
import { Textarea } from "./textarea/index.js";
import { TimePicker } from "./time-picker/index.js";
import { ToastRegion } from "./toast/index.js";
import { ToggleButton } from "./toggle-button/index.js";
import { Toolbar, ToolbarButton } from "./toolbar/index.js";
import { Tooltip, TooltipTrigger } from "./tooltip/index.js";
import { Tree, TreeItem, TreeItemLabel } from "./tree/index.js";

globalThis.__UI_SDK_STRICT__ = true;

describe("@fluent-ui-sdk/react 42-component Node SSR matrix", () => {
  it("renders all 42 manifest components cleanly in a true Node SSR environment (no window/document)", () => {
    expect(typeof window).toBe("undefined");
    expect(typeof document).toBe("undefined");

    const ssrMatrix: Record<string, () => string> = {
      button: () =>
        renderToString(
          <Button appearance="primary" size="large" shape="circular">
            Save
          </Button>,
        ),
      "message-bar": () =>
        renderToString(
          <MessageBar intent="info">
            <MessageBarBody>
              <MessageBarTitle>Status</MessageBarTitle>
              Operational
            </MessageBarBody>
          </MessageBar>,
        ),
      "toggle-button": () =>
        renderToString(
          <ToggleButton appearance="subtle" size="small">
            Mute
          </ToggleButton>,
        ),
      input: () => renderToString(<Input aria-label="Email" />),
      textarea: () => renderToString(<Textarea aria-label="Notes" />),
      checkbox: () =>
        renderToString(
          <Checkbox aria-label="Agree">
            <CheckboxIndicator>✓</CheckboxIndicator>
          </Checkbox>,
        ),
      switch: () =>
        renderToString(
          <Switch aria-label="Notifications">
            <SwitchThumb />
          </Switch>,
        ),
      "radio-group": () =>
        renderToString(
          <RadioGroup aria-label="Size" defaultValue="m">
            <Radio value="m">Medium</Radio>
          </RadioGroup>,
        ),
      field: () =>
        renderToString(
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input aria-label="Email" />
          </Field>,
        ),
      avatar: () =>
        renderToString(
          <Avatar size={32} aria-label="Ada Lovelace">
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>,
        ),
      divider: () => renderToString(<Divider />),
      "progress-bar": () =>
        renderToString(
          <ProgressBar value={40} max={100}>
            <ProgressTrack />
          </ProgressBar>,
        ),
      badge: () =>
        renderToString(
          <Badge appearance="tint" color="success">
            Ready
          </Badge>,
        ),
      spinner: () =>
        renderToString(
          <Spinner size="medium">
            <SpinnerTrack />
            <SpinnerLabel>Loading</SpinnerLabel>
          </Spinner>,
        ),
      dialog: () =>
        renderToString(
          <Dialog>
            <DialogTrigger>Open Dialog</DialogTrigger>
          </Dialog>,
        ),
      drawer: () =>
        renderToString(
          <Drawer type="inline" defaultOpen>
            <DrawerTrigger>Open Drawer</DrawerTrigger>
            <DrawerContent>
              <DrawerTitle>Panel</DrawerTitle>
            </DrawerContent>
          </Drawer>,
        ),
      popover: () =>
        renderToString(
          <Popover>
            <PopoverTrigger>Open Popover</PopoverTrigger>
          </Popover>,
        ),
      tooltip: () =>
        renderToString(
          <Tooltip>
            <TooltipTrigger>Hover</TooltipTrigger>
          </Tooltip>,
        ),
      menu: () =>
        renderToString(
          <Menu>
            <MenuTrigger>Open Menu</MenuTrigger>
          </Menu>,
        ),
      tabs: () =>
        renderToString(
          <Tabs defaultValue="t1">
            <TabsList>
              <TabsTab value="t1">Overview</TabsTab>
            </TabsList>
            <TabsPanel value="t1">Body</TabsPanel>
          </Tabs>,
        ),
      accordion: () =>
        renderToString(
          <Accordion>
            <AccordionItem value="a1">
              <AccordionHeader>
                <AccordionTrigger>Section 1</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>Content</AccordionPanel>
            </AccordionItem>
          </Accordion>,
        ),
      toast: () => renderToString(<ToastRegion />),
      breadcrumb: () =>
        renderToString(
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbButton>Home</BreadcrumbButton>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>,
        ),
      link: () => renderToString(<Link appearance="subtle">Docs</Link>),
      select: () =>
        renderToString(
          <Select>
            <SelectTrigger aria-label="Color">
              <SelectValue placeholder="Choose" />
            </SelectTrigger>
          </Select>,
        ),
      combobox: () =>
        renderToString(
          <Combobox>
            <ComboboxInput aria-label="City" />
          </Combobox>,
        ),
      dropdown: () =>
        renderToString(
          <Dropdown>
            <DropdownTrigger aria-label="Role">
              <DropdownValue placeholder="Choose" />
            </DropdownTrigger>
          </Dropdown>,
        ),
      slider: () =>
        renderToString(
          <Slider defaultValue={50}>
            <SliderControl>
              <SliderTrack />
              <SliderThumb aria-label="Volume" />
            </SliderControl>
          </Slider>,
        ),
      "spin-button": () =>
        renderToString(
          <SpinButton defaultValue={3}>
            <SpinButtonGroup>
              <SpinButtonInput aria-label="Count" />
            </SpinButtonGroup>
          </SpinButton>,
        ),
      rating: () =>
        renderToString(
          <Rating defaultValue={4} max={5} aria-label="Score">
            <RatingItem>★</RatingItem>
          </Rating>,
        ),
      calendar: () =>
        renderToString(
          <Calendar>
            <CalendarHeading />
          </Calendar>,
        ),
      "date-picker": () =>
        renderToString(
          <DatePicker>
            <DatePickerInput aria-label="Date" />
          </DatePicker>,
        ),
      "time-picker": () => renderToString(<TimePicker aria-label="Time" />),
      "tag-picker": () =>
        renderToString(
          <TagPicker>
            <TagPickerControl aria-label="Tags" />
          </TagPicker>,
        ),
      "swatch-picker": () =>
        renderToString(
          <SwatchPicker aria-label="Swatches">
            <SwatchPickerGroup>
              <ColorSwatch value="#0f6cbd" aria-label="Blue" />
            </SwatchPickerGroup>
          </SwatchPicker>,
        ),
      tree: () =>
        renderToString(
          <Tree aria-label="Files">
            <TreeItem value="f1">
              <TreeItemLabel>README.md</TreeItemLabel>
            </TreeItem>
          </Tree>,
        ),
      toolbar: () =>
        renderToString(
          <Toolbar aria-label="Tools">
            <ToolbarButton>Cut</ToolbarButton>
          </Toolbar>,
        ),
      carousel: () =>
        renderToString(
          <Carousel aria-label="Slides">
            <CarouselViewport>
              <CarouselContent>
                <CarouselSlider>
                  <CarouselItem>Slide 1</CarouselItem>
                </CarouselSlider>
              </CarouselContent>
            </CarouselViewport>
          </Carousel>,
        ),
      "data-grid": () =>
        renderToString(
          <DataGrid label="Users">
            <DataGridBody>
              <DataGridRow value="r1">
                <DataGridCell>Ada</DataGridCell>
              </DataGridRow>
            </DataGridBody>
          </DataGrid>,
        ),
      persona: () =>
        renderToString(
          <Persona name="Grace Hopper">
            <PersonaPrimaryText>Grace Hopper</PersonaPrimaryText>
          </Persona>,
        ),
      "teaching-popover": () =>
        renderToString(
          <TeachingPopover>
            <TeachingPopoverTrigger>Learn more</TeachingPopoverTrigger>
          </TeachingPopover>,
        ),
      overflow: () =>
        renderToString(
          <Overflow>
            <OverflowItem id="item-1">Item 1</OverflowItem>
          </Overflow>,
        ),
    };

    const manifestIds = manifest.components.filter((c) => c.ssr).map((c) => c.id);
    expect(Object.keys(ssrMatrix).toSorted()).toEqual(manifestIds.toSorted());

    for (const id of manifestIds) {
      const renderFn = ssrMatrix[id];
      expect(renderFn, `Missing SSR entry for ${id}`).toBeDefined();
      const html = renderFn ? renderFn() : "";
      expect(id === "toast" || html.length > 0, `SSR output for ${id} should be non-empty`).toBe(
        true,
      );
    }
  });
});
