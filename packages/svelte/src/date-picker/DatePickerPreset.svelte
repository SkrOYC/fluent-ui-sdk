<script lang="ts">
  import { DatePickerPreset as UiDatePickerPreset } from "@ui-sdk/svelte/date-picker";
  import type { ComponentProps } from "svelte";

  export type DatePickerPresetProps = ComponentProps<typeof UiDatePickerPreset>;

  let { ...rest }: DatePickerPresetProps = $props();
</script>

<UiDatePickerPreset data-fluent="date-picker-preset" {...rest} />
