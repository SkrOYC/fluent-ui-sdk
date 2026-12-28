import {
  Tabs as UiTabs,
  TabsIndicator as UiTabsIndicator,
  TabsList as UiTabsList,
  TabsPanel as UiTabsPanel,
  TabsTab as UiTabsTab,
  TabsTabIcon as UiTabsTabIcon,
  createTabsController,
} from "@ui-sdk/vue/tabs";
import { defineComponent, h, type PropType } from "vue";

export type TabsAppearance = "transparent" | "subtle";
export type TabsSize = "small" | "medium" | "large";

export const Tabs = defineComponent({
  name: "FluentTabs",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<TabsAppearance>,
      default: "transparent",
    },
    size: {
      type: String as PropType<TabsSize>,
      default: "medium",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiTabs,
        {
          ...attrs,
          "data-fluent": "tabs",
          "data-appearance": props.appearance,
          "data-size": props.size,
        },
        slots,
      );
  },
});

export const TabsList = defineComponent({
  name: "FluentTabsList",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<TabsAppearance>,
      default: undefined,
    },
    size: {
      type: String as PropType<TabsSize>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiTabsList,
        {
          ...attrs,
          "data-fluent": "tabs-list",
          "data-appearance": props.appearance,
          "data-size": props.size,
        },
        slots,
      );
  },
});

export const TabsTab = defineComponent({
  name: "FluentTabsTab",
  inheritAttrs: false,
  props: {
    value: {
      type: String,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(UiTabsTab, { ...attrs, value: props.value, "data-fluent": "tabs-tab" }, slots);
  },
});

export const TabsTabIcon = defineComponent({
  name: "FluentTabsTabIcon",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiTabsTabIcon, { ...attrs, "data-fluent": "tabs-tab-icon" }, slots);
  },
});

export const TabsIndicator = defineComponent({
  name: "FluentTabsIndicator",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiTabsIndicator, { ...attrs, "data-fluent": "tabs-indicator" }, slots);
  },
});

export const TabsPanel = defineComponent({
  name: "FluentTabsPanel",
  inheritAttrs: false,
  props: {
    value: {
      type: String,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(UiTabsPanel, { ...attrs, value: props.value, "data-fluent": "tabs-panel" }, slots);
  },
});

export { createTabsController };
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
} from "@ui-sdk/vue/tabs";
