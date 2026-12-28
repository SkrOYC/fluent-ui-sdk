<script lang="ts">
  import { ToolbarButton as UiToolbarButton } from "@ui-sdk/svelte/toolbar";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiToolbarButton> & {
    appearance?: "primary" | "subtle" | "transparent";
  };

  let { appearance = "subtle", class: className, ...rest }: Props = $props();
</script>

<UiToolbarButton
  data-fluent="toolbar-button"
  data-appearance={appearance}
  class={className ? `fluent-toolbar-button ${className}` : "fluent-toolbar-button"}
  {...rest}
/>
