import {
  Tabs as UiTabs,
  TabsIndicator as UiTabsIndicator,
  TabsList as UiTabsList,
  TabsPanel as UiTabsPanel,
  TabsTab as UiTabsTab,
  TabsTabIcon as UiTabsTabIcon,
  createTabsController,
} from "@ui-sdk/react/tabs";
import type { ComponentProps } from "react";

export type TabsAppearance = "transparent" | "subtle";
export type TabsSize = "small" | "medium" | "large";

export type TabsProps = ComponentProps<typeof UiTabs> & {
  appearance?: TabsAppearance;
  size?: TabsSize;
};

export function Tabs({
  appearance = "transparent",
  size = "medium",
  ...rest
}: TabsProps) {
  return (
    <UiTabs
      {...rest}
      data-fluent="tabs"
      data-appearance={appearance}
      data-size={size}
    />
  );
}

export type TabsListProps = ComponentProps<typeof UiTabsList> & {
  appearance?: TabsAppearance;
  size?: TabsSize;
};

export function TabsList({ appearance, size, ...rest }: TabsListProps) {
  return (
    <UiTabsList
      {...rest}
      data-fluent="tabs-list"
      data-appearance={appearance}
      data-size={size}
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
} from "@ui-sdk/react/tabs";
