<script lang="ts">
  import { DrawerHandle as UiDrawerHandle } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";
  import { getInlineDrawerContext } from "./inline-context.js";

  export type DrawerHandleProps = ComponentProps<typeof UiDrawerHandle>;

  let { ...rest }: DrawerHandleProps = $props();

  const inlineCtx = getInlineDrawerContext();
</script>

{#if !inlineCtx?.active}
  <UiDrawerHandle {...rest} data-fluent="drawer-handle" />
{/if}
