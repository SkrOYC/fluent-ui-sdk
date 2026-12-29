import { Avatar as UiAvatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar";
import type { ComponentProps } from "react";

export type AvatarShape = "circular" | "square";
export type AvatarColor = "neutral" | "brand" | "colorful";
export type AvatarActive = "active" | "inactive" | "unset";
export type AvatarSize = 16 | 20 | 24 | 28 | 32 | 36 | 40 | 48 | 56 | 64 | 72 | 96 | 120 | 128;

const AVATAR_COLORFUL_PALETTE = [
  "dark-red",
  "cranberry",
  "red",
  "pumpkin",
  "peach",
  "marigold",
  "gold",
  "brass",
  "brown",
  "forest",
  "seafoam",
  "dark-green",
  "light-teal",
  "teal",
  "steel",
  "blue",
  "royal-blue",
  "cornflower",
  "navy",
  "lavender",
  "purple",
  "grape",
  "lilac",
  "pink",
] as const;

function resolveColorfulPalette(seed: string | undefined): string | undefined {
  if (!seed) return undefined;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  return AVATAR_COLORFUL_PALETTE[Math.abs(hash) % AVATAR_COLORFUL_PALETTE.length];
}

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
  role = "img",
  "aria-label": ariaLabel,
  ...props
}: AvatarProps) {
  const seed = name ?? (typeof ariaLabel === "string" ? ariaLabel : undefined);
  const colorPalette = color === "colorful" ? resolveColorfulPalette(seed) : undefined;

  return (
    <UiAvatar
      role={role}
      aria-label={ariaLabel ?? name}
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
