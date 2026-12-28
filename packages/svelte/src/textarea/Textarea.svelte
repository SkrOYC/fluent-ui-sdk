<script lang="ts">
  import { Textarea as UiTextarea } from "@ui-sdk/svelte/textarea";
  import type { ComponentProps } from "svelte";

  export type TextareaAppearance =
    | "outline"
    | "filled-darker"
    | "filled-lighter"
    | "filled-darker-shadow"
    | "filled-lighter-shadow";
  export type TextareaSize = "small" | "medium" | "large";
  export type TextareaResize = "none" | "horizontal" | "vertical" | "both";

  type UiTextareaProps = ComponentProps<typeof UiTextarea>;

  export type TextareaProps = UiTextareaProps & {
    appearance?: TextareaAppearance;
    size?: TextareaSize;
    resize?: TextareaResize;
  };

  let {
    appearance = "outline",
    size = "medium",
    resize = "none",
    value = $bindable(),
    ...rest
  }: TextareaProps = $props();
</script>

<UiTextarea
  bind:value
  data-fluent="textarea"
  data-appearance={appearance}
  data-size={size}
  data-resize={resize}
  {...rest}
/>
