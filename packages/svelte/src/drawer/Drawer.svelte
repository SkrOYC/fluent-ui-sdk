<script lang="ts">
  import { Drawer as UiDrawer } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";

  export type DrawerType = "overlay" | "inline";
  export type DrawerPosition = "start" | "end" | "bottom";
  export type DrawerSize = "small" | "medium" | "large" | "full";

  type UiDrawerProps = ComponentProps<typeof UiDrawer>;

  export type DrawerProps = UiDrawerProps & {
    type?: DrawerType;
    position?: DrawerPosition;
  };

  let {
    type = "overlay",
    position = "start",
    modal,
    side,
    open = $bindable(),
    ...rest
  }: DrawerProps = $props();

  const resolvedModal = $derived(modal ?? type === "overlay");
  const resolvedSide = $derived(side ?? position);
</script>

<UiDrawer bind:open modal={resolvedModal} side={resolvedSide} {...rest} />
