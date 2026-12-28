<script lang="ts">
  import { NumberInputScrubAreaCursor as UiNumberInputScrubAreaCursor } from "@ui-sdk/svelte/number-input";
  import type { ComponentProps } from "svelte";

  export type SpinButtonScrubAreaCursorProps = ComponentProps<typeof UiNumberInputScrubAreaCursor>;
  let { ...rest }: SpinButtonScrubAreaCursorProps = $props();
</script>

<UiNumberInputScrubAreaCursor data-fluent="spin-button-scrub-area-cursor" {...rest} />
