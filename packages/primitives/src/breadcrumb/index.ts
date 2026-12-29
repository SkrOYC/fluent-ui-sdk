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

function isRtlElement(el: HTMLElement): boolean {
  const dirHost = el.closest("[dir]");
  if (dirHost) {
    return dirHost.getAttribute("dir")?.toLowerCase() === "rtl";
  }
  const computed = el.ownerDocument.defaultView?.getComputedStyle(el);
  return computed?.direction === "rtl";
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
      bind(el, { store }) {
        const onKeyDown = (event: KeyboardEvent) => {
          if (store.get().focusMode !== "arrow") {
            return;
          }
          const key = event.key;
          if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "Home" && key !== "End") {
            return;
          }
          const buttons = Array.from(
            el.querySelectorAll<HTMLElement>(
              '[data-fluent="breadcrumb-button"]:not([data-disabled]):not([aria-disabled="true"]):not([disabled])',
            ),
          ).filter((btn) => btn.closest('[data-fluent="breadcrumb"]') === el);

          if (buttons.length === 0) {
            return;
          }

          const activeEl = el.ownerDocument.activeElement;
          const currentIndex = buttons.findIndex(
            (btn) => btn === activeEl || (activeEl !== null && btn.contains(activeEl)),
          );
          if (currentIndex === -1) {
            return;
          }

          const rtl = isRtlElement(el);
          let targetIndex = currentIndex;
          if (key === "Home") {
            targetIndex = 0;
          } else if (key === "End") {
            targetIndex = buttons.length - 1;
          } else {
            const forward = (key === "ArrowRight" && !rtl) || (key === "ArrowLeft" && rtl);
            targetIndex = (currentIndex + (forward ? 1 : -1) + buttons.length) % buttons.length;
          }

          const target = buttons[targetIndex];
          if (target) {
            event.preventDefault();
            target.focus();
          }
        };

        el.addEventListener("keydown", onKeyDown);
        return () => {
          el.removeEventListener("keydown", onKeyDown);
        };
      },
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
        tabindex: props.disabled ? undefined : "0",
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
