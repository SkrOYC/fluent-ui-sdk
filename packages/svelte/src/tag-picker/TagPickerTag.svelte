<script lang="ts">
  import { TokenInputToken as UiTokenInputToken } from "@ui-sdk/svelte/token-input";
  import type { ComponentProps } from "svelte";

  export type TagPickerTagAppearance = "filled" | "outline" | "brand";
  export type TagPickerTagShape = "rounded" | "circular";

  let {
    appearance = "filled" as TagPickerTagAppearance,
    shape = "rounded" as TagPickerTagShape,
    ...rest
  }: ComponentProps<typeof UiTokenInputToken> & {
    appearance?: TagPickerTagAppearance;
    shape?: TagPickerTagShape;
  } = $props();
</script>

<UiTokenInputToken
  data-fluent="tag-picker-tag"
  data-appearance={appearance}
  data-shape={shape}
  {...rest}
/>
