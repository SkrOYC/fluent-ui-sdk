<script lang="ts">
  import { DrawerDescription as UiDrawerDescription } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";

  export type DrawerDescriptionProps = ComponentProps<typeof UiDrawerDescription>;

  let { ...rest }: DrawerDescriptionProps = $props();
</script>

<UiDrawerDescription data-fluent="drawer-description" {...rest} />
