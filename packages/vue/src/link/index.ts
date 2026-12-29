import { Button as UiButton } from "@ui-sdk/vue/button";
import { defineComponent, h, type PropType } from "vue";

export type LinkAppearance = "default" | "subtle";

function invokeListener(listener: unknown, ...args: unknown[]): void {
  if (typeof listener === "function") {
    listener(...args);
    return;
  }
  if (Array.isArray(listener)) {
    for (const fn of listener) {
      if (typeof fn === "function") {
        fn(...args);
      }
    }
  }
}

function omitButtonOnlyAttrs(source: Record<string, unknown>): Record<string, unknown> {
  const excluded = new Set([
    "focusableWhenDisabled",
    "focusable-when-disabled",
    "pendingAnnouncement",
    "pending-announcement",
    "onAction",
    "render",
    "onClick",
    "role",
    "aria-disabled",
  ]);
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(source)) {
    if (!excluded.has(key)) {
      result[key] = value;
    }
  }
  return result;
}

export const Link = defineComponent({
  name: "FluentLink",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<LinkAppearance>,
      default: "default",
    },
    inline: {
      type: Boolean,
      default: false,
    },
    href: {
      type: String,
      default: undefined,
    },
    target: {
      type: String,
      default: undefined,
    },
    rel: {
      type: String,
      default: undefined,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      if (props.href !== undefined) {
        const anchorAttrs = omitButtonOnlyAttrs(attrs);
        const onClickAttr = attrs["onClick"];
        const explicitRole = typeof attrs["role"] === "string" ? attrs["role"] : undefined;
        return h(
          "a",
          {
            ...anchorAttrs,
            "data-fluent": "link",
            "data-appearance": props.appearance,
            "data-inline": props.inline ? "true" : undefined,
            href: props.disabled ? undefined : props.href,
            role: props.disabled ? (explicitRole ?? "link") : attrs["role"],
            target: props.target,
            rel: props.rel,
            "aria-disabled": props.disabled ? "true" : attrs["aria-disabled"],
            onClick: (event: MouseEvent) => {
              if (props.disabled) {
                event.preventDefault();
                return;
              }
              invokeListener(onClickAttr, event);
            },
          },
          slots["default"]?.(),
        );
      }

      return h(
        UiButton,
        {
          ...attrs,
          disabled: props.disabled,
          "data-fluent": "link",
          "data-appearance": props.appearance,
          "data-inline": props.inline ? "true" : undefined,
        },
        slots,
      );
    };
  },
});
