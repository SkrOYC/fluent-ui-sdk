<script lang="ts">
  import { DrawerContent as UiDrawerContent } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";
  import type { DrawerSize } from "./Drawer.svelte";
  import {
    createInlineContentState,
    getInlineDrawerContext,
    pickSafeDialogAttrs,
    resolveSvelteClass,
  } from "./inline-context.js";

  type UiDrawerContentProps = ComponentProps<typeof UiDrawerContent>;

  export type DrawerContentProps = UiDrawerContentProps & {
    size?: DrawerSize;
    separator?: boolean;
    labeled?: boolean;
    described?: boolean;
  };

  let {
    size = "small",
    separator = false,
    labeled = false,
    described = false,
    children,
    ...rest
  }: DrawerContentProps = $props();

  const inlineCtx = getInlineDrawerContext();
  const safeDialogAttrs = $derived(pickSafeDialogAttrs(rest));
  const inlineState = $derived(
    createInlineContentState(inlineCtx?.open ?? false, inlineCtx?.side ?? "start"),
  );
</script>

{#if inlineCtx?.active}
  {#if inlineCtx.open || rest.keepMounted}
    <dialog
      {...safeDialogAttrs}
      id={typeof rest.id === "string" ? rest.id : inlineCtx.contentId}
      open={inlineCtx.open}
      aria-modal="false"
      aria-labelledby={
        rest["aria-labelledby"] ?? (inlineCtx.hasTitle || labeled ? inlineCtx.titleId : undefined)
      }
      aria-describedby={
        rest["aria-describedby"] ??
        (inlineCtx.hasDescription || described ? inlineCtx.descriptionId : undefined)
      }
      hidden={!inlineCtx.open || undefined}
      data-fluent="drawer-content"
      data-type="inline"
      data-side={inlineCtx.side}
      data-size={size}
      data-separator={separator ? "true" : undefined}
      data-open={inlineCtx.open ? "" : undefined}
      class={resolveSvelteClass(rest.class, inlineState)}
    >
      {@render children?.(inlineState)}
    </dialog>
  {/if}
{:else}
  <UiDrawerContent
    {...rest}
    data-fluent="drawer-content"
    data-size={size}
    data-separator={separator ? "true" : undefined}
    {children}
  />
{/if}
