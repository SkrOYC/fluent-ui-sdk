<script lang="ts">
  import { NumberInputDecrement as UiNumberInputDecrement } from "@ui-sdk/svelte/number-input";
  import type { ComponentProps } from "svelte";

  export type SpinButtonDecrementProps = ComponentProps<typeof UiNumberInputDecrement>;
  let { ...rest }: SpinButtonDecrementProps = $props();
</script>

<UiNumberInputDecrement data-fluent="spin-button-decrement" {...rest} />
