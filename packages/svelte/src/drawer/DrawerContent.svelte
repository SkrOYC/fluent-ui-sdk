<script lang="ts">
  import { DrawerContent as UiDrawerContent } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";
  import type { DrawerSize } from "./Drawer.svelte";
  import { createInlineContentState, getInlineDrawerContext } from "./inline-context.js";

  type UiDrawerContentProps = ComponentProps<typeof UiDrawerContent>;

  export type DrawerContentProps = UiDrawerContentProps & {
    size?: DrawerSize;
    separator?: boolean;
  };

  let { size = "small", separator = false, children, ...rest }: DrawerContentProps = $props();

  const inlineCtx = getInlineDrawerContext();
</script>

{#if inlineCtx?.active}
  {#if inlineCtx.open || rest.keepMounted}
    <dialog
      open={inlineCtx.open}
      aria-modal="false"
      aria-labelledby={inlineCtx.titleId}
      aria-describedby={inlineCtx.descriptionId}
      hidden={!inlineCtx.open || undefined}
      data-fluent="drawer-content"
      data-type="inline"
      data-side={inlineCtx.side}
      data-size={size}
      data-separator={separator ? "true" : undefined}
      data-open={inlineCtx.open ? "" : undefined}
      class={typeof rest.class === "string" ? rest.class : undefined}
    >
      {@render children?.(createInlineContentState(inlineCtx.open, inlineCtx.side))}
    </dialog>
  {/if}
{:else}
  <UiDrawerContent
    data-fluent="drawer-content"
    data-size={size}
    data-separator={separator ? "true" : undefined}
    {children}
    {...rest}
  />
{/if}
