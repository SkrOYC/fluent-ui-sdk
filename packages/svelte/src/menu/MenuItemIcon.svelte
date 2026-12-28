<script lang="ts">
  import { MenuItemIcon as UiMenuItemIcon } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiMenuItemIcon>;
  let props: Props = $props();
</script>

<UiMenuItemIcon {...props} data-fluent="menu-item-icon" />
