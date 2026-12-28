<script lang="ts">
  import { RadioGroup as UiRadioGroup } from "@ui-sdk/svelte/radio";
  import type { ComponentProps } from "svelte";

  export type RadioGroupLayout = "vertical" | "horizontal" | "horizontal-stacked";

  type UiRadioGroupProps = ComponentProps<typeof UiRadioGroup>;

  export type RadioGroupProps = UiRadioGroupProps & {
    layout?: RadioGroupLayout;
  };

  let {
    layout = "vertical",
    value = $bindable(),
    ...rest
  }: RadioGroupProps = $props();
</script>

<UiRadioGroup bind:value data-fluent="radio-group" data-layout={layout} {...rest} />
