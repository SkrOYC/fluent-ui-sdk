<script lang="ts">
  import { MenuItemIndicator as UiMenuItemIndicator } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiMenuItemIndicator>;
  let props: Props = $props();
</script>

<UiMenuItemIndicator {...props} data-fluent="menu-item-indicator" />
