<script lang="ts">
  import { DrawerClose as UiDrawerClose } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";

  export type DrawerCloseProps = ComponentProps<typeof UiDrawerClose>;

  let { ...rest }: DrawerCloseProps = $props();
</script>

<UiDrawerClose data-fluent="drawer-close" {...rest} />
