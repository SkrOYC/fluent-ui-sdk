<script lang="ts">
  import { DrawerTitle as UiDrawerTitle } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";

  export type DrawerTitleProps = ComponentProps<typeof UiDrawerTitle>;

  let { ...rest }: DrawerTitleProps = $props();
</script>

<UiDrawerTitle data-fluent="drawer-title" {...rest} />
