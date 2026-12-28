<script lang="ts">
  import { Toolbar as UiToolbar } from "@ui-sdk/svelte/toolbar";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiToolbar> & {
    size?: "small" | "medium" | "large";
  };

  let { size = "medium", class: className, ...rest }: Props = $props();
</script>

<UiToolbar
  data-fluent="toolbar"
  data-size={size}
  class={className ? `fluent-toolbar ${className}` : "fluent-toolbar"}
  {...rest}
/>
