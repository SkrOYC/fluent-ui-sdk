<script lang="ts">
  import { SelectTrigger as UiSelectTrigger } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiSelectTrigger> & {
    appearance?: "outline" | "underline" | "filled-darker" | "filled-lighter";
    size?: "small" | "medium" | "large";
  };

  let { appearance = "outline", size = "medium", ...rest }: Props = $props();
</script>

<UiSelectTrigger
  {...rest}
  data-fluent="dropdown-trigger"
  data-appearance={appearance}
  data-size={size}
/>
