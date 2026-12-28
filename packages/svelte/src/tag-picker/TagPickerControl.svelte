<script lang="ts">
  import { TokenInputEditor as UiTokenInputEditor } from "@ui-sdk/svelte/token-input";
  import type { ComponentProps } from "svelte";

  export type TagPickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
  export type TagPickerSize = "medium" | "large" | "extra-large";

  let {
    appearance = "outline",
    size = "medium",
    ...rest
  }: ComponentProps<typeof UiTokenInputEditor> & {
    appearance?: TagPickerAppearance;
    size?: TagPickerSize;
  } = $props();
</script>

<UiTokenInputEditor
  data-fluent="tag-picker-control"
  data-appearance={appearance}
  data-size={size}
  {...rest}
/>
