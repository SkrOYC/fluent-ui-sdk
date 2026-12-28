<script lang="ts">
  import { NumberInputScrubArea as UiNumberInputScrubArea } from "@ui-sdk/svelte/number-input";
  import type { ComponentProps } from "svelte";

  export type SpinButtonScrubAreaProps = ComponentProps<typeof UiNumberInputScrubArea>;
  let { ...rest }: SpinButtonScrubAreaProps = $props();
</script>

<UiNumberInputScrubArea data-fluent="spin-button-scrub-area" {...rest} />
