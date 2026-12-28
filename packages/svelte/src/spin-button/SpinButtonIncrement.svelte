<script lang="ts">
  import { NumberInputIncrement as UiNumberInputIncrement } from "@ui-sdk/svelte/number-input";
  import type { ComponentProps } from "svelte";

  export type SpinButtonIncrementProps = ComponentProps<typeof UiNumberInputIncrement>;
  let { ...rest }: SpinButtonIncrementProps = $props();
</script>

<UiNumberInputIncrement data-fluent="spin-button-increment" {...rest} />
