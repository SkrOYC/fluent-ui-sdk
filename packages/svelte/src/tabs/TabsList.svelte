<script lang="ts">
  import { TabsList as UiTabsList } from "@ui-sdk/svelte/tabs";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiTabsList> & {
    appearance?: "transparent" | "subtle";
    size?: "small" | "medium" | "large";
  };

  let { appearance, size, ...rest }: Props = $props();
</script>

<UiTabsList
  {...rest}
  data-fluent="tabs-list"
  data-appearance={appearance}
  data-size={size}
/>
