import { defineComponent, h, type PropType } from "vue";
import { Avatar as UiAvatar, AvatarFallback, AvatarImage } from "@ui-sdk/vue/avatar";

export type AvatarShape = "circular" | "square";
export type AvatarColor = "neutral" | "brand" | "colorful";
export type AvatarActive = "active" | "inactive" | "unset";
export type AvatarSize = 16 | 20 | 24 | 28 | 32 | 36 | 40 | 48 | 56 | 64 | 72 | 96 | 120 | 128;

export const Avatar = defineComponent({
  name: "FluentAvatar",
  inheritAttrs: false,
  props: {
    shape: {
      type: String as PropType<AvatarShape>,
      default: "circular",
    },
    size: {
      type: Number as PropType<AvatarSize>,
      default: 32,
    },
    color: {
      type: String as PropType<AvatarColor>,
      default: "neutral",
    },
    active: {
      type: String as PropType<AvatarActive>,
      default: "unset",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiAvatar,
        {
          ...attrs,
          "data-fluent": "avatar",
          "data-shape": props.shape,
          "data-size": String(props.size),
          "data-color": props.color,
          "data-active": props.active,
        },
        slots,
      );
  },
});

export { AvatarFallback, AvatarImage };
export type {
  AvatarFallbackProps,
  AvatarLoadingStatus,
  AvatarLoadingStatusChangeReason,
  AvatarOptions,
  AvatarPrimitive,
  AvatarState,
} from "@ui-sdk/vue/avatar";
