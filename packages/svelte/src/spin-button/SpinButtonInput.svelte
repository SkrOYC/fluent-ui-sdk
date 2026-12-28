<script lang="ts">
  import { NumberInputControl as UiNumberInputControl } from "@ui-sdk/svelte/number-input";
  import type { ComponentProps } from "svelte";

  export type SpinButtonInputProps = ComponentProps<typeof UiNumberInputControl>;
  let { ...rest }: SpinButtonInputProps = $props();
</script>

<UiNumberInputControl data-fluent="spin-button-input" {...rest} />
