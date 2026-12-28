<script lang="ts">
  import { Tabs as UiTabs } from "@ui-sdk/svelte/tabs";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiTabs> & {
    appearance?: "transparent" | "subtle";
    size?: "small" | "medium" | "large";
  };

  let {
    value = $bindable(),
    appearance = "transparent",
    size = "medium",
    ...rest
  }: Props = $props();
</script>

<UiTabs
  bind:value
  {...rest}
  data-fluent="tabs"
  data-appearance={appearance}
  data-size={size}
/>
