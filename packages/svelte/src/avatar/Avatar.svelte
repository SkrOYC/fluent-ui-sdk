<script lang="ts">
  import { Avatar as UiAvatar } from "@ui-sdk/svelte/avatar";
  import type { ComponentProps } from "svelte";

  export type AvatarShape = "circular" | "square";
  export type AvatarColor = "neutral" | "brand" | "colorful";
  export type AvatarActive = "active" | "inactive" | "unset";
  export type AvatarSize = 16 | 20 | 24 | 28 | 32 | 36 | 40 | 48 | 56 | 64 | 72 | 96 | 120 | 128;

  type UiAvatarProps = ComponentProps<typeof UiAvatar>;

  export type AvatarProps = UiAvatarProps & {
    shape?: AvatarShape;
    size?: AvatarSize;
    color?: AvatarColor;
    active?: AvatarActive;
  };

  let {
    shape = "circular",
    size = 32,
    color = "neutral",
    active = "unset",
    ...rest
  }: AvatarProps = $props();
</script>

<UiAvatar
  data-fluent="avatar"
  data-shape={shape}
  data-size={String(size)}
  data-color={color}
  data-active={active}
  {...rest}
/>
