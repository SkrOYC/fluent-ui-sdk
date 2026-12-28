<script lang="ts">
  import { DrawerContent as UiDrawerContent } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";
  import type { DrawerSize } from "./Drawer.svelte";

  type UiDrawerContentProps = ComponentProps<typeof UiDrawerContent>;

  export type DrawerContentProps = UiDrawerContentProps & {
    size?: DrawerSize;
    separator?: boolean;
  };

  let {
    size = "small",
    separator = false,
    ...rest
  }: DrawerContentProps = $props();
</script>

<UiDrawerContent
  data-fluent="drawer-content"
  data-size={size}
  data-separator={separator ? "true" : undefined}
  {...rest}
/>
