export { default as Tabs } from "./Tabs.svelte";
export { default as TabsIndicator } from "./TabsIndicator.svelte";
export { default as TabsList } from "./TabsList.svelte";
export { default as TabsPanel } from "./TabsPanel.svelte";
export { default as TabsTab } from "./TabsTab.svelte";
export { default as TabsTabIcon } from "./TabsTabIcon.svelte";
export { createTabsController } from "@ui-sdk/svelte/tabs";
export type {
  TabsApi,
  TabsChangeOptions,
  TabsController,
  TabsDirection,
  TabsIndicatorProps,
  TabsIndicatorState,
  TabsListState,
  TabsOptions,
  TabsOrientation,
  TabsPanelProps,
  TabsPanelState,
  TabsPrimitive,
  TabsState,
  TabsTabIconProps,
  TabsTabIconState,
  TabsTabProps,
  TabsTabState,
  TabsValueChangeReason,
} from "@ui-sdk/svelte/tabs";

export type TabsAppearance = "transparent" | "subtle";
export type TabsSize = "small" | "medium" | "large";
