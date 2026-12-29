<script lang="ts">
  import { DrawerTitle as UiDrawerTitle } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";
  import {
    getInlineDrawerContext,
    pickSafeDialogAttrs,
    resolveSvelteClass,
  } from "./inline-context.js";

  export type DrawerTitleProps = ComponentProps<typeof UiDrawerTitle>;

  let { children, ...rest }: DrawerTitleProps = $props();

  const inlineCtx = getInlineDrawerContext();

  $effect(() => {
    if (!inlineCtx?.active) {
      return;
    }
    return inlineCtx.registerTitle();
  });
</script>

{#if inlineCtx?.active}
  <h2
    {...pickSafeDialogAttrs(rest)}
    id={typeof rest.id === "string" ? rest.id : inlineCtx.titleId}
    data-fluent="drawer-title"
    class={resolveSvelteClass(rest.class, {})}
  >
    {@render children?.({})}
  </h2>
{:else}
  <UiDrawerTitle {...rest} data-fluent="drawer-title" {children} />
{/if}
