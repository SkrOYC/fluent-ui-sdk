"use client";

import { resolveAvatarColorfulPalette } from "@fluent-ui-sdk/primitives/avatar";
import { Avatar as UiAvatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar";
import type { ComponentProps } from "react";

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

export function Avatar({
  shape = "circular",
  size = 32,
  color = "neutral",
  active = "unset",
  name,
  role,
  "aria-label": ariaLabel,
  ...props
}: AvatarProps) {
  const resolvedLabel = ariaLabel ?? name;
  const seed = name ?? (typeof ariaLabel === "string" ? ariaLabel : undefined);
  const colorPalette = color === "colorful" ? resolveAvatarColorfulPalette(seed) : undefined;
  const resolvedRole = role ?? (resolvedLabel ? "img" : undefined);

  return (
    <UiAvatar
      role={resolvedRole}
      aria-label={resolvedLabel}
      data-fluent="avatar"
      data-shape={shape}
      data-size={String(size)}
      data-color={color}
      data-color-palette={colorPalette}
      data-active={active}
      {...props}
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
} from "@ui-sdk/react/avatar";
