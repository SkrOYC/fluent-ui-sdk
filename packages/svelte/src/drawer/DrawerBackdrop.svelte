<script lang="ts">
  import { DrawerBackdrop as UiDrawerBackdrop } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";

  export type DrawerBackdropProps = ComponentProps<typeof UiDrawerBackdrop>;

  let { ...rest }: DrawerBackdropProps = $props();
</script>

<UiDrawerBackdrop data-fluent="drawer-backdrop" {...rest} />
