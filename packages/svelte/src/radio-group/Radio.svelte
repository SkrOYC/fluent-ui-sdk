<script lang="ts">
  import { Radio as UiRadio } from "@ui-sdk/svelte/radio";
  import type { ComponentProps } from "svelte";

  type UiRadioProps = ComponentProps<typeof UiRadio>;
  export type RadioProps = UiRadioProps;

  let { ...rest }: RadioProps = $props();
</script>

<UiRadio data-fluent="radio" {...rest} />
