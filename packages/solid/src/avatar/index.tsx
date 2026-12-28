import { Avatar as UiAvatar, AvatarFallback, AvatarImage } from "@ui-sdk/solid/avatar";
import type { ComponentProps } from "solid-js";

export type AvatarShape = "circular" | "square";
export type AvatarColor = "neutral" | "brand" | "colorful";
export type AvatarActive = "active" | "inactive" | "unset";
export type AvatarSize = 16 | 20 | 24 | 28 | 32 | 36 | 40 | 48 | 56 | 64 | 72 | 96 | 120 | 128;

export type AvatarProps = ComponentProps<typeof UiAvatar> & {
  shape?: AvatarShape;
  size?: AvatarSize;
  color?: AvatarColor;
  active?: AvatarActive;
};

export function Avatar(props: AvatarProps) {
  return (
    <UiAvatar
      {...props}
      data-fluent="avatar"
      data-shape={props.shape ?? "circular"}
      data-size={String(props.size ?? 32)}
      data-color={props.color ?? "neutral"}
      data-active={props.active ?? "unset"}
    />
  );
}

export { AvatarFallback, AvatarImage };
export type {
  AvatarFallbackProps,
  AvatarLoadingStatus,
  AvatarLoadingStatusChangeReason,
  AvatarOptions,
  AvatarPrimitive,
  AvatarState,
} from "@ui-sdk/solid/avatar";
