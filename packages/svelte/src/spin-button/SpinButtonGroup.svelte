<script lang="ts">
  import { NumberInputGroup as UiNumberInputGroup } from "@ui-sdk/svelte/number-input";
  import type { ComponentProps } from "svelte";

  export type SpinButtonGroupProps = ComponentProps<typeof UiNumberInputGroup>;
  let { ...rest }: SpinButtonGroupProps = $props();
</script>

<UiNumberInputGroup data-fluent="spin-button-group" {...rest} />
