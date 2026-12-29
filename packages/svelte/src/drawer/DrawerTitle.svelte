<script lang="ts">
  import { DrawerTitle as UiDrawerTitle } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";
  import { getInlineDrawerContext } from "./inline-context.js";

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
    id={inlineCtx.titleId}
    {...rest}
    data-fluent="drawer-title"
    class={typeof rest.class === "string" ? rest.class : undefined}
  >
    {@render children?.({})}
  </h2>
{:else}
  <UiDrawerTitle data-fluent="drawer-title" {children} {...rest} />
{/if}
