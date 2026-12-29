<script lang="ts">
  import { Avatar as UiAvatar } from "@ui-sdk/svelte/avatar";
  import type { ComponentProps } from "svelte";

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

  type UiAvatarProps = ComponentProps<typeof UiAvatar>;

  export type AvatarProps = UiAvatarProps & {
    shape?: AvatarShape;
    size?: AvatarSize;
    color?: AvatarColor;
    active?: AvatarActive;
    name?: string;
  };

  let {
    shape = "circular",
    size = 32,
    color = "neutral",
    active = "unset",
    name,
    role = "img",
    "aria-label": ariaLabel,
    ...rest
  }: AvatarProps = $props();

  const colorPalette = $derived(
    color === "colorful"
      ? resolveColorfulPalette(name ?? (typeof ariaLabel === "string" ? ariaLabel : undefined))
      : undefined,
  );
</script>

<UiAvatar
  {role}
  aria-label={ariaLabel ?? name}
  data-fluent="avatar"
  data-shape={shape}
  data-size={String(size)}
  data-color={color}
  data-color-palette={colorPalette}
  data-active={active}
  {...rest}
/>
