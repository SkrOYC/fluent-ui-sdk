import "@ui-sdk/web/tabs";
export { createTabsController } from "@ui-sdk/web/tabs";
export type {
  TabsApi,
  TabsChangeOptions,
  TabsController,
  TabsDirection,
  TabsEvents,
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
  UiTabsElement,
} from "@ui-sdk/web/tabs";

export type TabsAppearance = "transparent" | "subtle";
export type TabsSize = "small" | "medium" | "large";

export interface FluentTabsOptions {
  appearance?: TabsAppearance;
  size?: TabsSize;
}

export function applyFluentTabs(
  element: HTMLElement,
  options: FluentTabsOptions = {},
): void {
  element.setAttribute("data-fluent", "tabs");
  element.setAttribute("data-appearance", options.appearance ?? "transparent");
  element.setAttribute("data-size", options.size ?? "medium");
}

export function applyFluentTabsList(
  element: HTMLElement,
  options: FluentTabsOptions = {},
): void {
  element.setAttribute("data-fluent", "tabs-list");
  if (options.appearance !== undefined) {
    element.setAttribute("data-appearance", options.appearance);
  } else {
    element.removeAttribute("data-appearance");
  }
  if (options.size !== undefined) {
    element.setAttribute("data-size", options.size);
  } else {
    element.removeAttribute("data-size");
  }
}

export function applyFluentTabsTab(element: HTMLElement): void {
  element.setAttribute("data-fluent", "tabs-tab");
}

export function applyFluentTabsTabIcon(element: HTMLElement): void {
  element.setAttribute("data-fluent", "tabs-tab-icon");
}

export function applyFluentTabsIndicator(element: HTMLElement): void {
  element.setAttribute("data-fluent", "tabs-indicator");
}

export function applyFluentTabsPanel(element: HTMLElement): void {
  element.setAttribute("data-fluent", "tabs-panel");
}
