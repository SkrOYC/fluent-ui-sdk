import { resolveAvatarColorfulPalette } from "@fluent-ui-sdk/primitives/avatar";
import { Avatar as UiAvatar, AvatarFallback, AvatarImage } from "@ui-sdk/solid/avatar";
import { omit, type ComponentProps } from "solid-js";

export type AvatarShape = "circular" | "square";
export type AvatarColor = "neutral" | "brand" | "colorful";
export type AvatarActive = "active" | "inactive" | "unset";
export type AvatarSize = 16 | 20 | 24 | 28 | 32 | 36 | 40 | 48 | 56 | 64 | 72 | 96 | 120 | 128;

export type AvatarProps = ComponentProps<typeof UiAvatar> & {
  shape?: AvatarShape;
  size?: AvatarSize;
  color?: AvatarColor;
  active?: AvatarActive;
  name?: string;
};

export function Avatar(props: AvatarProps) {
  const rest = omit(props, "color", "name", "role", "shape", "size", "active", "aria-label");
  const color = () => props.color ?? "neutral";
  const resolvedLabel = () => props["aria-label"] ?? props.name;
  const seed = () =>
    props.name ?? (typeof props["aria-label"] === "string" ? props["aria-label"] : undefined);
  const colorPalette = () =>
    color() === "colorful" ? resolveAvatarColorfulPalette(seed()) : undefined;
  const resolvedRole = () => props.role ?? (resolvedLabel() ? "img" : undefined);

  return (
    <UiAvatar
      {...rest}
      role={resolvedRole()}
      aria-label={resolvedLabel()}
      data-fluent="avatar"
      data-shape={props.shape ?? "circular"}
      data-size={String(props.size ?? 32)}
      data-color={color()}
      data-color-palette={colorPalette()}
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
