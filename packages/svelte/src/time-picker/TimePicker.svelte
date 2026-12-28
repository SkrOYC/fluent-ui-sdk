<script lang="ts">
  import { TimeInput as UiTimeInput } from "@ui-sdk/svelte/time-input";
  import type { ComponentProps } from "svelte";

  export type TimePickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
  export type TimePickerSize = "small" | "medium" | "large";

  let {
    appearance = "outline" as TimePickerAppearance,
    size = "medium" as TimePickerSize,
    value = $bindable(),
    ...rest
  }: ComponentProps<typeof UiTimeInput> & {
    appearance?: TimePickerAppearance;
    size?: TimePickerSize;
  } = $props();
</script>

<UiTimeInput
  bind:value
  data-fluent="time-picker"
  data-appearance={appearance}
  data-size={size}
  {...rest}
/>
