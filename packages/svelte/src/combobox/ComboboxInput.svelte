<script lang="ts">
  import { ComboboxInput as UiComboboxInput } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  type Props = Omit<ComponentProps<typeof UiComboboxInput>, "size"> & {
    appearance?: "outline" | "underline" | "filled-darker" | "filled-lighter";
    size?: "small" | "medium" | "large";
  };

  let { appearance = "outline", size = "medium", ...rest }: Props = $props();
</script>

<UiComboboxInput
  {...rest}
  data-fluent="combobox-input"
  data-appearance={appearance}
  data-size={size}
/>
