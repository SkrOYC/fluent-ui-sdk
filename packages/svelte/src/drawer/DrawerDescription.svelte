<script lang="ts">
  import { DrawerDescription as UiDrawerDescription } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";
  import { getInlineDrawerContext } from "./inline-context.js";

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
    {...rest}
    id={inlineCtx.descriptionId}
    data-fluent="drawer-description"
    class={typeof rest.class === "string" ? rest.class : undefined}
  >
    {@render children?.({})}
  </p>
{:else}
  <UiDrawerDescription data-fluent="drawer-description" {children} {...rest} />
{/if}
