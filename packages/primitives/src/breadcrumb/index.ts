import { definePrimitive } from "@ui-sdk/core";

export type BreadcrumbSize = "small" | "medium" | "large";
export type BreadcrumbFocusMode = "tab" | "arrow";

export interface BreadcrumbOptions {
  size?: BreadcrumbSize | undefined;
  focusMode?: BreadcrumbFocusMode | undefined;
  label?: string | undefined;
}

export interface BreadcrumbState {
  size: BreadcrumbSize;
  focusMode: BreadcrumbFocusMode;
  label: string;
}

export interface BreadcrumbButtonProps {
  current?: boolean | undefined;
  disabled?: boolean | undefined;
}

export const breadcrumb = definePrimitive({
  name: "breadcrumb",
  options: {
    size: "string",
    focusMode: "string",
    label: "string",
  },
  controlled: [],
  state: (options: BreadcrumbOptions): BreadcrumbState => ({
    size: options.size ?? "medium",
    focusMode: options.focusMode ?? "tab",
    label: options.label ?? "Breadcrumb",
  }),
  sync: (options): Partial<BreadcrumbState> => {
    const next: Partial<BreadcrumbState> = {};
    if (options.size !== undefined) {
      next.size = options.size;
    }
    if (options.focusMode !== undefined) {
      next.focusMode = options.focusMode;
    }
    if (options.label !== undefined) {
      next.label = options.label;
    }
    return next;
  },
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({
        "aria-label": state.label,
        "data-fluent": "breadcrumb",
        "data-size": state.size,
        "data-focus-mode": state.focusMode,
      }),
    }),
    list: slot({
      attrs: () => ({
        "data-fluent": "breadcrumb-list",
      }),
    }),
    item: slot({
      attrs: () => ({
        "data-fluent": "breadcrumb-item",
      }),
    }),
    button: slot<BreadcrumbButtonProps>({
      props: {
        current: "boolean",
        disabled: "boolean",
      },
      attrs: (_state, { props }) => ({
        "data-fluent": "breadcrumb-button",
        "aria-current": props.current ? "page" : undefined,
        "aria-disabled": props.disabled ? "true" : undefined,
        "data-current": props.current ? "" : undefined,
        "data-disabled": props.disabled ? "" : undefined,
      }),
    }),
    divider: slot({
      attrs: () => ({
        "data-fluent": "breadcrumb-divider",
        "aria-hidden": "true",
      }),
    }),
  }),
  agent: {
    actions: [],
    shown: () => true,
  },
});
