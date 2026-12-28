<script lang="ts">
  import { DatePicker as UiDatePicker } from "@ui-sdk/svelte/date-picker";
  import type { ComponentProps } from "svelte";

  export type DatePickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
  export type DatePickerSize = "small" | "medium" | "large";

  export type DatePickerProps = ComponentProps<typeof UiDatePicker> & {
    appearance?: DatePickerAppearance;
    size?: DatePickerSize;
  };

  let { appearance = "outline", size = "medium", ...rest }: DatePickerProps = $props();
</script>

<UiDatePicker
  data-fluent="date-picker"
  data-appearance={appearance}
  data-size={size}
  {...rest}
/>
