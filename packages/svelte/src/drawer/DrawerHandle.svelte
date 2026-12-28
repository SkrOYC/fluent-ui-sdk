<script lang="ts">
  import { DrawerHandle as UiDrawerHandle } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";

  export type DrawerHandleProps = ComponentProps<typeof UiDrawerHandle>;

  let { ...rest }: DrawerHandleProps = $props();
</script>

<UiDrawerHandle data-fluent="drawer-handle" {...rest} />
