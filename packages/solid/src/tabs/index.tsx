import {
  Tabs as UiTabs,
  TabsIndicator as UiTabsIndicator,
  TabsList as UiTabsList,
  TabsPanel as UiTabsPanel,
  TabsTab as UiTabsTab,
  TabsTabIcon as UiTabsTabIcon,
  createTabsController,
} from "@ui-sdk/solid/tabs";
import { omit, type ComponentProps } from "solid-js";

export type TabsAppearance = "transparent" | "subtle";
export type TabsSize = "small" | "medium" | "large";

export type TabsProps = ComponentProps<typeof UiTabs> & {
  appearance?: TabsAppearance;
  size?: TabsSize;
};

export function Tabs(props: TabsProps) {
  const rest = omit(props, "appearance", "size");
  return (
    <UiTabs
      {...rest}
      data-fluent="tabs"
      data-appearance={props.appearance ?? "transparent"}
      data-size={props.size ?? "medium"}
    />
  );
}

export type TabsListProps = ComponentProps<typeof UiTabsList> & {
  appearance?: TabsAppearance;
  size?: TabsSize;
};

export function TabsList(props: TabsListProps) {
  const rest = omit(props, "appearance", "size");
  return (
    <UiTabsList
      {...rest}
      data-fluent="tabs-list"
      data-appearance={props.appearance}
      data-size={props.size}
    />
  );
}

export type TabsTabProps = ComponentProps<typeof UiTabsTab>;
export function TabsTab(props: TabsTabProps) {
  return <UiTabsTab {...props} data-fluent="tabs-tab" />;
}

export type TabsTabIconProps = ComponentProps<typeof UiTabsTabIcon>;
export function TabsTabIcon(props: TabsTabIconProps) {
  return <UiTabsTabIcon {...props} data-fluent="tabs-tab-icon" />;
}

export type TabsIndicatorProps = ComponentProps<typeof UiTabsIndicator>;
export function TabsIndicator(props: TabsIndicatorProps) {
  return <UiTabsIndicator {...props} data-fluent="tabs-indicator" />;
}

export type TabsPanelProps = ComponentProps<typeof UiTabsPanel>;
export function TabsPanel(props: TabsPanelProps) {
  return <UiTabsPanel {...props} data-fluent="tabs-panel" />;
}

export { createTabsController };
export type {
  TabsApi,
  TabsChangeOptions,
  TabsController,
  TabsDirection,
  TabsIndicatorState,
  TabsListState,
  TabsOptions,
  TabsOrientation,
  TabsPanelState,
  TabsPrimitive,
  TabsState,
  TabsTabIconState,
  TabsTabState,
  TabsValueChangeReason,
} from "@ui-sdk/solid/tabs";
