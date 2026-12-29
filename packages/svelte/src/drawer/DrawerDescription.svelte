<script lang="ts">
  import { DrawerDescription as UiDrawerDescription } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";
  import {
    getInlineDrawerContext,
    pickSafeDialogAttrs,
    resolveSvelteClass,
  } from "./inline-context.js";

  export type DrawerDescriptionProps = ComponentProps<typeof UiDrawerDescription>;

  let { children, ...rest }: DrawerDescriptionProps = $props();

  const inlineCtx = getInlineDrawerContext();

  $effect(() => {
    if (!inlineCtx?.active) {
      return;
    }
    return inlineCtx.registerDescription();
  });
</script>

{#if inlineCtx?.active}
  <p
    {...pickSafeDialogAttrs(rest)}
    id={typeof rest.id === "string" ? rest.id : inlineCtx.descriptionId}
    data-fluent="drawer-description"
    class={resolveSvelteClass(rest.class, {})}
  >
    {@render children?.({})}
  </p>
{:else}
  <UiDrawerDescription {...rest} data-fluent="drawer-description" {children} />
{/if}
