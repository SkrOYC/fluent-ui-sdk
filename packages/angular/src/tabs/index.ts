import { Directive, input } from "@angular/core";
import {
  Tabs as UiTabs,
  TabsIndicator as UiTabsIndicator,
  TabsList as UiTabsList,
  TabsPanel as UiTabsPanel,
  TabsTab as UiTabsTab,
  TabsTabIcon as UiTabsTabIcon,
  createTabsController,
} from "@ui-sdk/angular/tabs";

export type TabsAppearance = "transparent" | "subtle";
export type TabsSize = "small" | "medium" | "large";

@Directive({
  selector: "[fluentTabs]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiTabs,
      inputs: [
        "value",
        "defaultValue",
        "orientation",
        "activation",
        "loop",
        "hiddenUntilFound",
      ],
      outputs: ["valueChange", "beforeValueChange"],
    },
  ],
  host: {
    "data-fluent": "tabs",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
  },
})
export class Tabs {
  readonly appearance = input<TabsAppearance>("transparent");
  readonly size = input<TabsSize>("medium");
}

@Directive({
  selector: "[fluentTabsList]",
  standalone: true,
  hostDirectives: [{ directive: UiTabsList }],
  host: {
    "data-fluent": "tabs-list",
    "[attr.data-appearance]": "appearance() ?? null",
    "[attr.data-size]": "size() ?? null",
  },
})
export class TabsList {
  readonly appearance = input<TabsAppearance | undefined>(undefined);
  readonly size = input<TabsSize | undefined>(undefined);
}

@Directive({
  selector: "[fluentTabsTab]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiTabsTab,
      inputs: ["value", "disabled"],
    },
  ],
  host: {
    "data-fluent": "tabs-tab",
  },
})
export class TabsTab {}

@Directive({
  selector: "[fluentTabsTabIcon]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiTabsTabIcon,
      inputs: ["mirror"],
    },
  ],
  host: {
    "data-fluent": "tabs-tab-icon",
  },
})
export class TabsTabIcon {}

@Directive({
  selector: "[fluentTabsIndicator]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiTabsIndicator,
      inputs: ["followHover"],
    },
  ],
  host: {
    "data-fluent": "tabs-indicator",
  },
})
export class TabsIndicator {}

@Directive({
  selector: "[fluentTabsPanel]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiTabsPanel,
      inputs: ["value", "keepMounted", "hiddenUntilFound"],
    },
  ],
  host: {
    "data-fluent": "tabs-panel",
  },
})
export class TabsPanel {}

export { createTabsController };
export type { TabsValueChange } from "@ui-sdk/angular/tabs";
