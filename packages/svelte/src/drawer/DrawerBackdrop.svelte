<script lang="ts">
  import { DrawerBackdrop as UiDrawerBackdrop } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";
  import { getInlineDrawerContext } from "./inline-context.js";

  export type DrawerBackdropProps = ComponentProps<typeof UiDrawerBackdrop>;

  let { ...rest }: DrawerBackdropProps = $props();

  const inlineCtx = getInlineDrawerContext();
</script>

{#if !inlineCtx?.active}
  <UiDrawerBackdrop data-fluent="drawer-backdrop" {...rest} />
{/if}
