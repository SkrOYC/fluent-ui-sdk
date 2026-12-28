<script lang="ts">
  import { NumberInput as UiNumberInput } from "@ui-sdk/svelte/number-input";
  import type { ComponentProps } from "svelte";

  export type SpinButtonAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
  export type SpinButtonSize = "small" | "medium";

  export type SpinButtonProps = ComponentProps<typeof UiNumberInput> & {
    appearance?: SpinButtonAppearance;
    size?: SpinButtonSize;
  };

  let { appearance = "outline", size = "medium", ...rest }: SpinButtonProps = $props();
</script>

<UiNumberInput
  data-fluent="spin-button"
  data-appearance={appearance}
  data-size={size}
  {...rest}
/>
